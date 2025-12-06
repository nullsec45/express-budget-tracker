export function responseValue(status, statusCode, message){
    return {
        status,
        statusCode,
        message,
    }
}

export function responseValueWithData(status, statusCode, message, data){
    return {
        status, 
        statusCode,
        message, 
        data
    }
}