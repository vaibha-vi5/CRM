
# config.py
import mysql.connector

def get_db_connection():
    connection = mysql.connector.connect(
        host='localhost',       # your MySQL host
        user='root',            # your MySQL username
        password='pn*7MrCaiCls', # your MySQL password
        database='crm_db'
    )
    return connection
