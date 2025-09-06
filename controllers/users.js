const { getPool } = require('../config');
const { successResponse, errorResponse } = require('../utils/response');
const MESSAGES = require('../constant');
const getUsersRegistrationDate = async (req, res) => {
    try {
        const pool = getPool();

        if (!pool) {
            return errorResponse(res, MESSAGES.ERROR.DB_CONNECTION, 500);
        }

        const query = `
      SELECT DISTINCT registration_date
      FROM Users
      ORDER BY registration_date DESC;
    `;
        const result = await pool.request().query(query);

        if (!result.recordset || result.recordset.length === 0) {
            return errorResponse(res, MESSAGES.ERROR.NO_REGISTRATION_DATES, 404);
        }

        const formatted = result.recordset.map(r => ({
            registration_date: r.registration_date
                ? r.registration_date.toISOString().split('T')[0]
                : null
        }));

        return successResponse(
            res,
            { users_registration_dates: formatted },
            MESSAGES.SUCCESS.USERS_FETCHED
        );

    } catch (err) {
        console.error("Error fetching users registration dates:", err.message);
        return errorResponse(res, MESSAGES.ERROR.INTERNAL_SERVER, 500, err.message);
    }
};

const getUserStatsByYear = async (req, res) => {
  try {
    const pool = getPool();
    if (!pool) {
      return errorResponse(res, MESSAGES.ERROR.DB_CONNECTION, 500);
    }

    const { year } = req.params;

    const query = `
      WITH Months(month_number, month_name) AS (
        SELECT * FROM (VALUES
          (1, 'January'),
          (2, 'February'),
          (3, 'March'),
          (4, 'April'),
          (5, 'May'),
          (6, 'June'),
          (7, 'July'),
          (8, 'August'),
          (9, 'September'),
          (10, 'October'),
          (11, 'November'),
          (12, 'December')
        ) AS v(month_number, month_name)
      )
      SELECT month_name, user_count FROM (
        SELECT 
          m.month_name,
          COUNT(u.user_id) AS user_count,
          m.month_number
        FROM Months m
        LEFT JOIN Users u
          ON MONTH(u.registration_date) = m.month_number
         AND YEAR(u.registration_date) = @year
        GROUP BY m.month_name, m.month_number

        UNION ALL

        SELECT 
          'Total',
          COUNT(*),
          13
        FROM Users
        WHERE YEAR(registration_date) = @year
      ) AS t
      ORDER BY month_number;
    `;

    const result = await pool
      .request()
      .input("year", year)
      .query(query);

    const stats = result.recordset.map(r => ({
      month_name: r.month_name,
      user_count: r.user_count
    }));

    return successResponse(
      res,
      { stats },
      MESSAGES.SUCCESS.USERS_FETCHED
    );

  } catch (err) {
    console.error("Error fetching users stats by year:", err.message);
    return errorResponse(res, MESSAGES.ERROR.INTERNAL_SERVER, 500, err.message);
  }
};


module.exports = { getUsersRegistrationDate, getUserStatsByYear };
