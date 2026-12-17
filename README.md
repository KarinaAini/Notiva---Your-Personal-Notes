# Notiva – Personal Notes Workspace

Notiva is a lightweight, browser-based note-taking application developed using HTML, CSS, and JavaScript. It provides a simple and organized digital workspace where users can create, edit, search, and manage personal notes. Notiva also supports PDF export and English writing assistance to help users organize their thoughts and improve their writing.

## Features

- **Create Notes:** Create new notes with custom titles and content.
- **Edit Notes:** Modify existing notes whenever needed.
- **Automatic Saving:** Save changes automatically without manual intervention.
- **Search Notes:** Find notes by searching keywords in titles and content.
- **Delete Notes:** Remove notes that are no longer needed.
- **PDF Export:** Export individual notes as PDF documents.
- **English Writing Assistance:** Support spelling, grammar, and vocabulary suggestions.
- **Responsive Design:** Access the application through desktop and mobile browsers.
- **Local Database:** Store notes using IndexedDB directly in the browser.

## Technology Stack

| Technology | Description |
|---|---|
| HTML5 | Structures the application interface. |
| CSS3 | Handles styling, layout, and responsiveness. |
| JavaScript | Implements application functionality and interactions. |
| IndexedDB | Provides local browser-based data storage. |
| Browser Print API | Supports PDF document generation. |

## Project Structure

```text
Notiva/
├── index.html       # Main application interface
├── style.css        # Styling and responsive layout
├── script.js        # Application logic and database operations
└── README.md        # Project documentation
```

## System Requirements

Before running Notiva, ensure that you have:

- A modern web browser (Google Chrome, Microsoft Edge, or Mozilla Firefox).
- Visual Studio Code (recommended for development).
- Live Server extension for Visual Studio Code (recommended).
- An internet connection for externally hosted fonts or online resources.

No additional backend installation, database server, or package manager is required.

## Installation and Setup

### 1. Download the Project

1. Open the project's GitHub repository.
2. Click the **Code** button.
3. Select **Download ZIP**.
4. Extract the downloaded ZIP file to your preferred directory.

### 2. Open the Project

1. Launch Visual Studio Code.
2. Select **File → Open Folder**.
3. Locate and select the extracted Notiva project folder.
4. Ensure that all project files are available in the Explorer panel.

## Running the Application

### Option 1: Using Visual Studio Code and Live Server (Recommended)

1. Open Visual Studio Code.
2. Navigate to the Extensions panel.
3. Search for **Live Server** and install the extension.
4. Open `index.html`.
5. Right-click inside the editor.
6. Select **Open with Live Server**.
7. The application will automatically open in your default browser.

The application will usually run at:

```text
http://127.0.0.1:5500/
```

To stop the local server, click **Port: 5500** in the VS Code status bar or close the active Live Server session.

### Option 2: Opening Directly in a Browser

1. Open the extracted Notiva project folder.
2. Locate `index.html`.
3. Double-click the file.
4. The application will open in your default browser.

Using Live Server is recommended for a more consistent development environment.

## Application Usage

### Creating a Note
Click the **New Note** button to create a new note. Enter a title and start writing in the editor.

### Editing a Note
Select an existing note from the sidebar. Its title and content will appear in the editor, allowing you to make changes.

### Searching for Notes
Use the search field to find notes by entering keywords from their titles or content.

### Automatic Saving
Changes made to a note are saved automatically. No manual save button is required.

### Deleting a Note
Select the note you want to remove and click **Delete**. Confirm the action when prompted.

### Exporting Notes to PDF
1. Open the note you want to export.
2. Click the **PDF** button.
3. The browser's print dialog will appear.
4. Select **Save as PDF** as the destination.
5. Review the document preview and adjust print settings if necessary.
6. Click **Save** and choose your preferred storage location.

## Database and Data Storage

Notiva uses **IndexedDB**, a built-in browser database that allows structured data to be stored locally without requiring an external database server.

Each note is stored as an individual record containing:

| Field | Description |
|---|---|
| `id` | Unique identifier assigned to each note. |
| `title` | Title of the note. |
| `content` | Written content of the note. |
| `createdAt` | Date and time the note was created. |
| `updatedAt` | Date and time the note was last modified. |

The database is initialized automatically when the application is opened for the first time.

All note operations, including creating, editing, retrieving, and deleting records, are handled through IndexedDB.

**Storage Limitations:**
- Notes are stored locally in the browser profile.
- Data is not automatically synchronized across different devices.
- Clearing browser site data may permanently delete stored notes.
- Notes are not uploaded to an external server.

## PDF Export

Notiva provides PDF export through the browser's built-in printing functionality. This allows users to generate PDF documents without installing additional PDF software.

The exported document contains the selected note's title and content. Its typography and layout depend on the PDF export template, application styles, and browser print settings.

## Troubleshooting

| Problem | Possible Solution |
|---|---|
| Application does not open | Check that `index.html` exists in the project folder. |
| CSS styles are missing | Ensure `style.css` is linked correctly in `index.html`. |
| Notes are not saved | Check browser storage permissions and IndexedDB availability. |
| Notes are missing | Use the same browser profile and origin where the notes were created. |
| PDF export does not open | Allow pop-ups for the local application. |
| Fonts appear differently | Check your internet connection and browser print settings. |

## Privacy and Limitations

Notiva currently operates as a client-side application. Notes are stored locally through IndexedDB and are not transmitted to an external database.

Users should be aware that:
- There is no built-in cloud synchronization.
- There is no user authentication system.
- Browser storage may be removed when site data is cleared.
- PDF generation depends on browser printing capabilities.

## Future Development

Potential improvements include:

- Cloud database integration and cross-device synchronization.
- User authentication and personalized workspaces.
- Note categorization and tagging.
- Rich-text editing and formatting customization.
- Improved PDF export with consistent typography.
- Advanced English grammar checking and vocabulary recommendations.
- Note backup, import, and restoration.

---

**Notiva – Your thoughts, beautifully organized.**