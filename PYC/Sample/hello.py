"""Benign sample for testing pycdc and pycdas in dfirws."""


def greet(name):
    return f"Hello, {name}!"


if __name__ == "__main__":
    for who in ("dfirws", "analyst"):
        print(greet(who))
