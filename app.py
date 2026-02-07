from flask import Flask, render_template, request, session, redirect, url_for, jsonify
from flask_sqlalchemy import SQLAlchemy
from sqlalchemy import func

app = Flask(__name__)
app.secret_key = "cheie_ultra_secreta_123"

app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///jocuri.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)


class UserScore(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(50), nullable=False)
    game = db.Column(db.String(50), nullable=False)
    score = db.Column(db.Integer, nullable=False)

with app.app_context():
    db.create_all()

@app.route('/')
def index():
    if 'username' in session:
        clasament = db.session.query(
            UserScore.username, 
            UserScore.game, 
            func.max(UserScore.score).label('top_score')
        ).group_by(UserScore.username).order_by(func.max(UserScore.score).desc()).limit(10).all()

        jocuri = [
            {'id': 'hangman', 'nume': 'Spanzuratoarea'},
            {'id': 'tictactoe', 'nume': 'X si 0'},
            {'id': 'clicker', 'nume': 'Fast Clicker'},
            {'id': 'paddle', 'nume': 'Paddle Bounce'},
            {'id': 'aim', 'nume': 'Aim Trainer'}
        ]
        return render_template('index.html', jocuri=jocuri, clasament=clasament)
    
    return render_template('index.html')

@app.route('/login', methods=['POST'])
def login():
    username = request.form.get('username')
    if username:
        session['username'] = username
    return redirect(url_for('index'))

@app.route('/play/<game_id>')
def play(game_id):
    if 'username' not in session:
        return redirect(url_for('index'))
        
    instr_dict = {
        'hangman': 'Folosește TASTATURA pentru a ghici literele. Ai grijă, la 6 greșeli ești spânzurat!', 
        'tictactoe': 'Dă CLICK pe pătrățele pentru a pune X. Încearcă să faci o linie de 3 înaintea calculatorului.',
        'clicker': '🤖 Robotelul are nevoie de tine! Apasă SPACE sau CLICK ca să sari peste laserele roșii.', 
        'paddle': 'Mișcă MOUSE-UL stânga-dreapta pentru a ține mingea în joc.', 
        'aim': 'Dă CLICK pe cercurile albastre cât mai repede pentru a aduna puncte.'
    }
    
    return render_template('joc.html', 
                           game_id=game_id, 
                           instr=instr_dict.get(game_id, "Distracție plăcută!"))

@app.route('/save_score', methods=['POST'])
def save_score():
    data = request.json
    if 'username' in session:
        nou_scor = UserScore(
            username=session['username'], 
            game=data['game'], 
            score=data['score']
        )
        db.session.add(nou_scor)
        db.session.commit()
    return jsonify({"status": "success"})

@app.route('/logout')
def logout():
    session.pop('username', None)
    return redirect(url_for('index'))

if __name__ == '__main__':
    app.run(debug=True)