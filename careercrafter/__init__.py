from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_bcrypt import Bcrypt
from flask_login import LoginManager
from flask_mail import Mail
from dotenv import load_dotenv
import os

load_dotenv()  # Load environment variables from .env file

app = Flask(__name__)
app.config["SQLALCHEMY_DATABASE_URI"] = "mysql://root:@localhost/career_crafter"
app.config["SECRET_KEY"] = "mysecretkey123"
db: SQLAlchemy = SQLAlchemy(app)
bcrypt = Bcrypt(app)
login_manager = LoginManager(app)
login_manager.login_view = 'login'
login_manager.login_message_category = 'info'
app.config['MAIL_SERVER'] = 'smtp.googlemail.com'
app.config['MAIL_PORT'] = 587
app.config['MAIL_USE_TLS'] = True
app.config['MAIL_USERNAME'] = "careercrafters6mp@gmail.com" # SMTP username (your email address)
app.config['MAIL_PASSWORD'] = "wlyortfelqtynlzh " # SMTP password
app.config['MAIL_DEFAULT_SENDER'] = ('Career_Crafter', "careercrafters6mp@gmail.com")  # Sender name and email address
mail = Mail(app)

from careercrafter import routes
