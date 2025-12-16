# .env (for credentials) file imports
from dotenv import load_dotenv
from os import getenv

from sqlalchemy import false, create_engine
from sqlalchemy.orm import sessionmaker

# Load .env file
load_dotenv()

# Retrieve credentials
USER = getenv("POSTGRES_USER")
PWD = getenv("POSTGRES_PWD")
DB = getenv("POSTGRES_DB")
HOST = getenv("POSTGRES_HOST")
PORT = getenv("POSTGRES_PORT")

# Create database URL with username and password specified
db_url = f"postgresql+psycopg2://{USER}:{PWD}@{HOST}:{PORT}/{DB}"

# Create engine passing database URL
engine = create_engine(db_url)

# Create session. Check parameters
session_local = sessionmaker(autocommit=False, autoflush=False, bind=engine)