# In-memory session store
sessions = {}

def create_session(user_id, specialist_id):
    session_id = f"{user_id}_{specialist_id}"
    sessions[session_id] = []
    return session_id

def get_session(session_id):
    return sessions.get(session_id)

def append_message(session_id, role, content):
    if session_id not in sessions:
        sessions[session_id] = []
    sessions[session_id].append({
        "role": role,
        "content": content
    })
