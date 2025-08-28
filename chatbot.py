from flask import Flask, request, jsonify, render_template
import json

app = Flask(__name__, static_folder="static", template_folder="templates")

# Function to get a response from the JSON file
def get_response_from_json(user_message):
    try:
        with open('responses.json', 'r') as file:
            data = json.load(file)
            
        for item in data['responses']:
            # Check if the user's message contains the keyword from the JSON
            if item['question'].lower() in user_message.lower():
                return item['answer']
                
        # Return a default response if no match is found
        return "I'm sorry, I don't understand that. Can you please rephrase?"

    except FileNotFoundError:
        return "Error: Responses file not found."
    except json.JSONDecodeError:
        return "Error: Invalid JSON format in responses file."

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/chat", methods=["POST"])
def chat():
    user_message = request.json.get("message")
    if not user_message:
        return jsonify({"error": "Message is required"}), 400

    chatbot_reply = get_response_from_json(user_message)

    return jsonify({"response": chatbot_reply})

if __name__ == "__main__":
    app.run(debug=True)