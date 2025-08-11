export const successResponse = (res, data, statusCode = 200) => {
    return res.status(statusCode).json({
        success: true,
        ...data
    });
};

export const errorResponse = (res, error, statusCode = 500) => {
    const message = typeof error === 'string' ? error : error.message;
    return res.status(statusCode).json({
        success: false,
        error: message
    });
};