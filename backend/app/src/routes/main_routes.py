from flask import Blueprint, render_template, jsonify
# from app.src.control.select_folder_control import select_folder
import os 

main_bp = Blueprint("main", __name__)

@main_bp.route("/")
def home():
    USE_LLM = os.getenv("USE_LLM") in ["1", "true", "True", "TRUE"]
    return render_template("index.html", USE_LLM=USE_LLM)

@main_bp.route("/config", methods=["GET"])
def get_config():
    # Informa ao frontend Next (porta 3000) se o uso de LLM está ativo.
    # O Next não consegue ler o .env do backend nem recebe a flag via template
    # (como o front antigo), então ele consulta este endpoint ao iniciar.
    # Com use_llm=false, o backend devolve mockups e o front não deve exigir
    # configuração de LLM para gerar.
    use_llm = os.getenv("USE_LLM") in ["1", "true", "True", "TRUE"]
    return jsonify({"use_llm": use_llm}), 200