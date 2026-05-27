from flask import jsonify

def success_response(data=None, message="Success", status_code=200):
    """Standardized successful API response wrapper."""
    return jsonify({
        "status": "success",
        "message": message,
        "data": data
    }), status_code

def error_response(message="An error occurred", error_code="INTERNAL_ERROR", status_code=500, details=None):
    """Standardized failed API response wrapper."""
    response = {
        "status": "error",
        "message": message,
        "code": error_code
    }
    if details:
        response["details"] = str(details)
        
    return jsonify(response), status_code
