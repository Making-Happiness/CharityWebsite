from database.connection import database_connection

def test_database_connection_helper_exists():
    assert database_connection is not None
