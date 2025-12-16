import db_models # Needed to obtain the information about models
from db_config import engine # Needed to obtain database connection
import logging
"""
***FOR DEVELOPMENT USE ONLY***

Script for database initialization
Creates all tables described in db_models.py
Ignores all existing tables
"""
# Configure basic logging to see what the engine is executing
logging.basicConfig()
logging.getLogger('sqlalchemy.engine').setLevel(logging.INFO)

def initialize_database():
    print("Initializing database")
    # This line creates the tables
    db_models.Base.metadata.create_all(bind=engine)

    print("Table creation successfully completed!")

if __name__ == "__main__":
    initialize_database()