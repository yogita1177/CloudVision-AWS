from auth import hash_password

fake_users_db = {
    "student@example.com": {
        "email": "student@example.com",
        "hashed_password": hash_password("password123")
    }
}