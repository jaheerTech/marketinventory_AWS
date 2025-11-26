# AWS Project Setup and Execution Guide

This document outlines the steps to set up and run the AWS project.

## Prerequisites

Before you begin, ensure you have the following installed:

*   Python 3.x
*   pip (Python package installer)
*   Flask
*   Flask-CORS

## Setup Instructions

1.  **Create a virtual environment (recommended):**

    ```shell
    python -m venv venv
    ```

2.  **Activate the virtual environment:**

    *   **Windows:**

        ```shell
        venv\Scripts\activate
        ```

3.  **Install the required Python packages:**

    ```shell
    pip install Flask Flask-CORS
    ```

## Execution Instructions

1.  **Navigate to the project directory:**

    ```shell
    cd d:\Projectj\Aws_project
    ```

2.  **Run the Flask server:**

    ```shell
    python server.py
    ```

    This will start the server on `http://127.0.0.1:5000`. The `debug=True` option in the `server.py` file enables debugging mode, so you'll see more detailed error messages in the console if something goes wrong.

3.  **Access the application:**

    *   Open `page1.html` or `page2.html` in your web browser.  Since `server.py` is set up to serve `page2.html` at the root, you can also access it via `http://127.0.0.1:5000/`.

## Notes

*   The `data.json` file stores the inventory data. The server will create this file if it doesn't exist.
*   The `Flask-CORS` library is used to handle Cross-Origin Resource Sharing (CORS) issues, allowing the frontend (HTML/JavaScript) to communicate with the backend (Flask server) even when they are served from different origins.
*   Remember to deactivate the virtual environment when you're finished:

    ```shell
    deactivate
    ```
