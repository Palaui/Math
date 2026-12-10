import ast
import io
import subprocess
import sys
import tokenize
from pathlib import Path


def tracked_python_files() -> list[str]:
    output = subprocess.run(
        ["git", "ls-files", "--cached", "--others", "--exclude-standard"],
        capture_output=True,
        text=True,
        check=True,
    ).stdout
    return [line for line in output.splitlines() if line.endswith(".py")]


def comment_problems(path: str, source: str) -> list[str]:
    tokens = tokenize.generate_tokens(io.StringIO(source).readline)
    return [
        f"  {path}:{token.start[0]}  {token.string}"
        for token in tokens
        if token.type == tokenize.COMMENT
    ]


def docstring_problems(path: str, source: str) -> list[str]:
    tree = ast.parse(source, filename=path)
    owners = [
        tree,
        *(
            node
            for node in ast.walk(tree)
            if isinstance(node, ast.FunctionDef | ast.AsyncFunctionDef | ast.ClassDef)
        ),
    ]
    problems: list[str] = []
    for owner in owners:
        first = owner.body[0] if owner.body else None
        if (
            isinstance(first, ast.Expr)
            and isinstance(first.value, ast.Constant)
            and isinstance(first.value.value, str)
        ):
            problems.append(f"  {path}:{first.lineno}  docstring")
    return problems


def main(arguments: list[str]) -> int:
    files = [file for file in (arguments or tracked_python_files()) if file.endswith(".py")]
    problems: list[str] = []
    for file in files:
        source = Path(file).read_text(encoding="utf-8")
        problems += comment_problems(file, source)
        problems += docstring_problems(file, source)
    if problems:
        print("\n✖ Code comments and docstrings are not allowed:\n", file=sys.stderr)
        print("\n".join(problems), file=sys.stderr)
        print("\n  Use clear names instead. See CODE_GUIDELINES.md for details.\n", file=sys.stderr)
        return 1
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
