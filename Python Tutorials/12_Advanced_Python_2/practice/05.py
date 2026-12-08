# by using pip freeze , duplicate an existing venv gicing a new name by reuirements.txt

'''1. Save dependencies from the original venv
pip freeze > requirements.txt

2. Create new venv
python -m venv venv_copy

3. Activate it
venv_copy\Scripts\activate

4. Install all dependencies
pip install -r requirements.txt'''