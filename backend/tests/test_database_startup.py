from sqlalchemy import create_engine, inspect

from app import main


def test_initialize_database_creates_user_table(monkeypatch):
    engine = create_engine("sqlite://")
    monkeypatch.setattr(main, "engine", engine)

    main._initialize_database()

    assert inspect(engine).has_table("users")
    engine.dispose()
