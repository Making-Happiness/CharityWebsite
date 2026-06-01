from rest_framework.response import Response

def ok(data):
    return Response({"success": True, "data": data}, status=200)

def created(data):
    return Response({"success": True, "data": data}, status=201)

def error(message, status=400):
    return Response({"success": False, "error": {"message": message}}, status=status)
