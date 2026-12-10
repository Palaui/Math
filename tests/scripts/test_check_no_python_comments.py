import importlib.util
from pathlib import Path
from types import ModuleType


def load_checker() -> ModuleType:
    path = Path(__file__).resolve().parents[2] / "scripts" / "check_no_python_comments.py"
    spec = importlib.util.spec_from_file_location("check_no_python_comments", path)
    assert spec is not None and spec.loader is not None
    module = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(module)
    return module


checker = load_checker()


def test_clean_code_passes() -> None:
    source = "def area(width: int, height: int) -> int:\n    return width * height\n"
    assert checker.comment_problems("clean.py", source) == []
    assert checker.docstring_problems("clean.py", source) == []


def test_hash_comment_is_found() -> None:
    source = "total = 1\n# explain\n"
    assert checker.comment_problems("commented.py", source) == ["  commented.py:2  # explain"]


def test_hash_inside_string_is_not_a_comment() -> None:
    source = 'label = "# not a comment"\n'
    assert checker.comment_problems("string.py", source) == []


def test_docstrings_are_found() -> None:
    source = (
        '"""Module."""\n\n\nclass Shape:\n    """Shape."""\n\n\ndef f() -> None:\n    """F."""\n'
    )
    problems = checker.docstring_problems("documented.py", source)
    assert problems == [
        "  documented.py:1  docstring",
        "  documented.py:5  docstring",
        "  documented.py:9  docstring",
    ]
