const iconData = {
  database:
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1kYXRhYmFzZSIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPGVsbGlwc2UgY3g9IjEyIiBjeT0iNSIgcng9IjkiIHJ5PSIzIiAvPgogIDxwYXRoIGQ9Ik0zIDV2MTRhOSAzIDAgMCAwIDE4IDBWNSIgLz4KICA8cGF0aCBkPSJNMyAxMmE5IDMgMCAwIDAgMTggMCIgLz4KPC9zdmc+Cg==)",
  "chart-column":
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jaGFydC1jb2x1bW4iCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iY3VycmVudENvbG9yIgogIHN0cm9rZS13aWR0aD0iMiIKICBzdHJva2UtbGluZWNhcD0icm91bmQiCiAgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIKPgogIDxwYXRoIGQ9Ik0zIDN2MTZhMiAyIDAgMCAwIDIgMmgxNiIgLz4KICA8cGF0aCBkPSJNMTggMTdWOSIgLz4KICA8cGF0aCBkPSJNMTMgMTdWNSIgLz4KICA8cGF0aCBkPSJNOCAxN3YtMyIgLz4KPC9zdmc+Cg==)",
  "code-xml":
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb2RlLXhtbCIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0ibTE4IDE2IDQtNC00LTQiIC8+CiAgPHBhdGggZD0ibTYgOC00IDQgNCA0IiAvPgogIDxwYXRoIGQ9Im0xNC41IDQtNSAxNiIgLz4KPC9zdmc+Cg==)",
  brain:
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1icmFpbiIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTEyIDE4VjUiIC8+CiAgPHBhdGggZD0iTTE1IDEzYTQuMTcgNC4xNyAwIDAgMS0zLTQgNC4xNyA0LjE3IDAgMCAxLTMgNCIgLz4KICA8cGF0aCBkPSJNMTcuNzA3IDYuMjk0QTMgMyAwIDEgMCAxMiA1YTMgMyAwIDEgMC01LjcwNyAxLjI5NCIgLz4KICA8cGF0aCBkPSJNMTcuOTk2IDUuMTI1YTQgNCAwIDAgMSAyLjUyNiA1Ljc3IiAvPgogIDxwYXRoIGQ9Ik0xOCAxOGE0IDQgMCAwIDAgMi03LjQ2NSIgLz4KICA8cGF0aCBkPSJNMTkuOTY3IDE3LjQ4MmE0IDQgMCAxIDEtNy45NjcuNTE3IDQgNCAwIDEgMS03Ljk2Ny0uNTE3IiAvPgogIDxwYXRoIGQ9Ik02IDE4YTQgNCAwIDAgMS0yLTcuNDY1IiAvPgogIDxwYXRoIGQ9Ik02LjAwNCA1LjEyNWE0IDQgMCAwIDAtMi41MjYgNS43NyIgLz4KPC9zdmc+Cg==)",
  "arrow-up":
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy11cCIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0ibTUgMTIgNy03IDcgNyIgLz4KICA8cGF0aCBkPSJNMTIgMTlWNSIgLz4KPC9zdmc+Cg==)",
  "arrow-down":
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy1kb3duIgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTIgNXYxNCIgLz4KICA8cGF0aCBkPSJtMTkgMTItNyA3LTctNyIgLz4KPC9zdmc+Cg==)",
  download:
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1kb3dubG9hZCIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTEyIDE1VjMiIC8+CiAgPHBhdGggZD0iTTIxIDE1djRhMiAyIDAgMCAxLTIgMkg1YTIgMiAwIDAgMS0yLTJ2LTQiIC8+CiAgPHBhdGggZD0ibTcgMTAgNSA1IDUtNSIgLz4KPC9zdmc+Cg==)",
  sun: "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1zdW4iCiAgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIgogIHdpZHRoPSIyNCIKICBoZWlnaHQ9IjI0IgogIHZpZXdCb3g9IjAgMCAyNCAyNCIKICBmaWxsPSJub25lIgogIHN0cm9rZT0iY3VycmVudENvbG9yIgogIHN0cm9rZS13aWR0aD0iMiIKICBzdHJva2UtbGluZWNhcD0icm91bmQiCiAgc3Ryb2tlLWxpbmVqb2luPSJyb3VuZCIKPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTIiIHI9IjQiIC8+CiAgPHBhdGggZD0iTTEyIDJ2MiIgLz4KICA8cGF0aCBkPSJNMTIgMjB2MiIgLz4KICA8cGF0aCBkPSJtNC45MyA0LjkzIDEuNDEgMS40MSIgLz4KICA8cGF0aCBkPSJtMTcuNjYgMTcuNjYgMS40MSAxLjQxIiAvPgogIDxwYXRoIGQ9Ik0yIDEyaDIiIC8+CiAgPHBhdGggZD0iTTIwIDEyaDIiIC8+CiAgPHBhdGggZD0ibTYuMzQgMTcuNjYtMS40MSAxLjQxIiAvPgogIDxwYXRoIGQ9Im0xOS4wNyA0LjkzLTEuNDEgMS40MSIgLz4KPC9zdmc+Cg==)",
  x: "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS14IgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMTggNiA2IDE4IiAvPgogIDxwYXRoIGQ9Im02IDYgMTIgMTIiIC8+Cjwvc3ZnPgo=)",
  menu: "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1tZW51IgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNNCA1aDE2IiAvPgogIDxwYXRoIGQ9Ik00IDEyaDE2IiAvPgogIDxwYXRoIGQ9Ik00IDE5aDE2IiAvPgo8L3N2Zz4K)",
  moon: "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1tb29uIgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAuOTg1IDEyLjQ4NmE5IDkgMCAxIDEtOS40NzMtOS40NzJjLjQwNS0uMDIyLjYxNy40Ni40MDIuODAzYTYgNiAwIDAgMCA4LjI2OCA4LjI2OGMuMzQ0LS4yMTUuODI1LS4wMDQuODAzLjQwMSIgLz4KPC9zdmc+Cg==)",
  copy: "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jb3B5IgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cmVjdCB3aWR0aD0iMTQiIGhlaWdodD0iMTQiIHg9IjgiIHk9IjgiIHJ4PSIyIiByeT0iMiIgLz4KICA8cGF0aCBkPSJNNCAxNmMtMS4xIDAtMi0uOS0yLTJWNGMwLTEuMS45LTIgMi0yaDEwYzEuMSAwIDIgLjkgMiAyIiAvPgo8L3N2Zz4K)",
  check:
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1jaGVjayIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTIwIDYgOSAxN2wtNS01IiAvPgo8L3N2Zz4K)",
  "map-pin":
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1tYXAtcGluIgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJNMjAgMTBjMCA0Ljk5My01LjUzOSAxMC4xOTMtNy4zOTkgMTEuNzk5YTEgMSAwIDAgMS0xLjIwMiAwQzkuNTM5IDIwLjE5MyA0IDE0Ljk5MyA0IDEwYTggOCAwIDAgMSAxNiAwIiAvPgogIDxjaXJjbGUgY3g9IjEyIiBjeT0iMTAiIHI9IjMiIC8+Cjwvc3ZnPgo=)",
  mail: "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1tYWlsIgogIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyIKICB3aWR0aD0iMjQiCiAgaGVpZ2h0PSIyNCIKICB2aWV3Qm94PSIwIDAgMjQgMjQiCiAgZmlsbD0ibm9uZSIKICBzdHJva2U9ImN1cnJlbnRDb2xvciIKICBzdHJva2Utd2lkdGg9IjIiCiAgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIgogIHN0cm9rZS1saW5lam9pbj0icm91bmQiCj4KICA8cGF0aCBkPSJtMjIgNy04Ljk5MSA1LjcyN2EyIDIgMCAwIDEtMi4wMDkgMEwyIDciIC8+CiAgPHJlY3QgeD0iMiIgeT0iNCIgd2lkdGg9IjIwIiBoZWlnaHQ9IjE2IiByeD0iMiIgLz4KPC9zdmc+Cg==)",
  "arrow-up-right":
    "url(data:image/svg+xml;base64,PCEtLSBAbGljZW5zZSBsdWNpZGUtc3RhdGljIHYxLjk2LjAgLSBJU0MgLS0+CjxzdmcKICBjbGFzcz0ibHVjaWRlIGx1Y2lkZS1hcnJvdy11cC1yaWdodCIKICB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciCiAgd2lkdGg9IjI0IgogIGhlaWdodD0iMjQiCiAgdmlld0JveD0iMCAwIDI0IDI0IgogIGZpbGw9Im5vbmUiCiAgc3Ryb2tlPSJjdXJyZW50Q29sb3IiCiAgc3Ryb2tlLXdpZHRoPSIyIgogIHN0cm9rZS1saW5lY2FwPSJyb3VuZCIKICBzdHJva2UtbGluZWpvaW49InJvdW5kIgo+CiAgPHBhdGggZD0iTTcgN2gxMHYxMCIgLz4KICA8cGF0aCBkPSJNNyAxNyAxNyA3IiAvPgo8L3N2Zz4K)",
};
const internships = [
  [
    "Oct – Nov 2026",
    "APPSeCONNECT Automation Pvt. Ltd.",
    "Techno-Functional Intern",
    "I built and tested six workflows with APPSe AI to connect CRM, finance, customer support, payment and logistics applications. My role combined two tasks: understanding how a business process moves between teams and testing whether the connected applications complete that process from start to finish.",
  ],
  [
    "May – Aug 2026",
    "Graphura India Private Limited",
    "AI and Data Analytics Intern",
    "I prepared datasets, implemented machine learning models and tested their predictions using model evaluation and explainable AI techniques. I worked across the model lifecycle, from preparing inputs to evaluating outputs. I was especially interested in which features influenced a prediction and how to explain that result to someone reviewing it.",
  ],
  [
    "Jun 2025",
    "Asian Institute of Technology, Thailand",
    "Global Intern · Cybersecurity & Data Analytics",
    "I explored how AI techniques can be applied to network security through the Global Internship Program at AIT in Thailand. The program brought together cybersecurity and data analytics. I focused on how patterns in network data can help identify activity worth investigating.",
  ],
];
const projects = [
  [
    "GlucoCare",
    "Healthcare",
    "Explaining gestational diabetes risk predictions.",
    "I combined 12 machine learning algorithms in a bagging-based framework and used SHAP and LIME to explain individual predictions. The research evaluation reported 97.7% accuracy and 0.998 AUC. The demo is for educational use.",
    "https://gluco-care-151i.vercel.app/",
    "A Comprehensive Machine Learning Framework for Gestational Diabetes Prediction and Risk Analysis Utilizing Explainable AI",
    "ICACCP 2025 · Springer, 2026",
  ],
  [
    "Spectra-MobileNet",
    "Computer vision",
    "Estimating prawn freshness from images.",
    "I co-authored a lightweight MobileNetV2 model that combines spectral and spatial features. Ordinal regression accounts for the ordering of freshness grades. The reported accuracy was 95.62%.",
    "https://www.wseas.com/journals/articles.php?id=11998",
    "Spectra-MobileNet: A Frequency-Aware Ordinal Framework for Fine-Grained Prawn Freshness Assessment",
    "WSEAS Transactions on Signal Processing · 2026",
  ],
  [
    "GenReviewAI",
    "NLP",
    "Collecting customer feedback through QR codes.",
    "I built a review workflow across customer, owner and administrator portals. Customers can edit suggested wording before submitting. A TF-IDF and logistic regression classifier labels sentiment with 79.3% reported accuracy.",
  ],
  [
    "Fish quality assessment",
    "Computer vision",
    "Classifying fish quality using a custom image dataset.",
    "I developed a pipeline for preprocessing and augmenting images, trained a convolutional neural network and used PCA to examine features. The classifier achieved approximately 90% accuracy.",
    null,
    "Automated Quality Evaluation of Fishes with Image Enhancement and Machine Learning Techniques by Uniquely Constructed Data Sets",
    "NCRTST · 2025 · NCRTST25-JGEC-102-0010",
  ],
];
const $ = (s) => document.querySelector(s);
const icon = (n) => `<i data-i="${n}"></i>`;
function icons() {
  document
    .querySelectorAll("i[data-i]")
    .forEach((i) => i.style.setProperty("--image", iconData[i.dataset.i]));
}
const groups = [
  ["code-xml", "Languages", "Python · C · SQL"],
  [
    "brain",
    "Machine learning",
    "Deep learning · NLP · Computer vision · Explainable AI",
  ],
  [
    "chart-column",
    "Data & evaluation",
    "Data preprocessing · Feature engineering · Model evaluation · PCA · SHAP · LIME",
  ],
  [
    "database",
    "Computer science & tools",
    "Data structures · DBMS · OOP · FastAPI · SQLAlchemy · APPSe AI",
  ],
];
$("#skillset").innerHTML = groups
  .map(
    ([n, title, list]) =>
      `<article class="box">${icon(n)}<h3>${title}</h3><p>${list}</p></article>`,
  )
  .join("");
const bullets = [
  [
    "Built six end-to-end automation workflows using APPSe AI.",
    "Connected CRM, finance, customer support, payments and logistics applications across the workflows.",
    "Tested each workflow from start to finish to check how the connected applications handled the business process.",
  ],
  [
    "Prepared datasets for machine learning experiments.",
    "Implemented machine learning models and tested their predictions.",
    "Evaluated model performance and applied explainable AI techniques to interpret the results.",
  ],
  [
    "Earned selection for AIT’s Global Internship Program in Thailand.",
    "Studied cybersecurity alongside data analytics during the June 2025 program.",
    "Applied AI techniques to network security in hands-on work.",
  ],
];
$("#jobs").innerHTML = internships
  .map(
    ([date, org, role], i) =>
      `<details ${i ? "" : "open"}><summary><small>${date}</small><div><h3>${org}</h3>${role}</div></summary><ul>${bullets[i].map((t) => "<li>" + t + "</li>").join("")}</ul></details>`,
  )
  .join("");
const modal = $("dialog");
function show(html) {
  $("#detail").innerHTML = html;
  icons();
  modal.showModal();
}
$(".photo").onclick = () =>
  show(
    '<img src="assets/ait.webp" alt="Full view of the AIT campus and Suvajit"><p>Asian Institute of Technology · Thailand, June 2025</p>',
  );
modal.onclick = (e) => {
  if (e.target === modal) modal.close();
};
const studies = [
  [
    "What drives a risk prediction?",
    "A prediction alone gives little insight into why a model reached it. The framework combines multiple learners, then uses SHAP and LIME to show which input features contribute to an individual result.",
    "Bagging · SHAP · LIME",
  ],
  [
    "Why does the order of grades matter?",
    "Freshness changes gradually. Predicting the next grade is a smaller error than confusing opposite ends of the scale. The architecture combines spatial detail with frequency information and uses an ordinal head to retain that ordering.",
    "MobileNetV2 · Spectral fusion · Ordinal regression",
  ],
  [
    "From a QR scan to an inbox",
    "A customer chooses a rating and tags, then writes feedback or edits a suggested draft. Owners can review sentiment, prioritize low ratings and track each response from new to resolved. Administrators manage business access.",
    "FastAPI · SQLAlchemy · TF-IDF",
  ],
  [
    "How can images support quality checks?",
    "The project starts with a custom image collection. Augmentation introduces variation during training, while PCA helps explore how image features vary across samples. The classifier was evaluated on this project dataset.",
    "CNN · PCA · Image augmentation",
  ],
];
const paperLinks = [
  "https://doi.org/10.1007/978-3-032-13555-1_17",
  projects[1][4],
  null,
  "https://naac-api-score-iem.s3.ap-south-1.amazonaws.com/uploads/1754989612486-NCRTST25-JGEC-102-0010.pdf",
];
function publication(i) {
  return (
    '<a class="link" target="_blank" rel="noopener" href="' +
    paperLinks[i] +
    '">' +
    ["Springer chapter", "WSEAS article", "", "Read paper (PDF)"][i] +
    " ↗</a>"
  );
}
const cases = [
  [
    "A gestational diabetes risk score alone leaves a question unanswered. Which inputs most influenced the prediction?",
    "I developed a bagging-based framework that brought together 12 machine learning algorithms. I used SHAP and LIME to examine how the inputs contributed to individual predictions.",
    "The challenge was to explain the combined model’s output while retaining a way to evaluate its predictive performance.",
    "The research evaluation reported 97.7% accuracy and an AUC of 0.998. The GlucoCare demo is for educational use.",
  ],
  [
    "Prawn freshness changes gradually, so a classifier needs to distinguish between closely related grades.",
    "I co-authored Spectra-MobileNet, a lightweight architecture built on MobileNetV2. Our parallel fusion module combined spatial image features with information from the frequency domain.",
    "The grades have a natural order. We used an ordinal regression head to account for that relationship when classifying images.",
    "The model reached 95.62% accuracy in our evaluation and outperformed VGG16, InceptionV3 and ResNet50.",
  ],
  [
    "Businesses need a way to collect feedback and identify which reviews deserve attention first.",
    "I built three portals for customers, business owners and administrators. Customers scan a QR code, select a rating and tags, then write a review or edit a suggested draft.",
    "I connected the customer submission flow to an owner inbox where teams can prioritize feedback and track its resolution.",
    "The sentiment classifier combined TF-IDF features with logistic regression and achieved 79.3% accuracy.",
  ],
  [
    "How can an image help classify fish quality, and which visual features separate the classes?",
    "I built a custom dataset pipeline, preprocessed the images and applied augmentation to introduce variation into training. I trained a convolutional neural network to classify fish quality.",
    "To investigate differences in the image features, I used principal component analysis to explore them in fewer dimensions.",
    "The classifier achieved approximately 90% accuracy on the project dataset.",
  ],
];
function project(i) {
  show(
    `<small>${projects[i][1]}</small><h3>${projects[i][0]}</h3><div class="tags">Stack · ${studies[i][2]}</div>${cases[i].map((t, j) => "<h4>" + ["Problem", "Approach", "Challenge", "Result"][j] + "</h4><p>" + t + "</p>").join("")}<div class="links">${i === 0 ? '<a class="btn" target="_blank" href="' + projects[i][4] + '">Launch demo ↗</a>' : ""}${paperLinks[i] ? publication(i) : '<a class="link" href="mailto:2004majhi@gmail.com?subject=GenReviewAI%20demo">Request a walkthrough ↗</a>'}</div>`,
  );
  modal.scrollTop = 0;
}
$("#search").oninput = () => $("#filters [aria-pressed=true]").click();
for (const type of ["All", ...new Set(projects.map((p) => p[1]))]) {
  let b = document.createElement("button");
  b.textContent = type;
  $("#filters").append(b);
  b.onclick = () => {
    for (let f of $("#filters").children)
      f.setAttribute("aria-pressed", f === b);
    $("#cards").innerHTML = projects
      .map(([name, t, short], i) =>
        (type === "All" || type === t) &&
        [name, t, short, studies[i][2], ...cases[i]]
          .join(" ")
          .toLowerCase()
          .includes($("#search").value.trim().toLowerCase())
          ? `<button class="box card" onclick="project(${i})"><canvas width=960 height=320 data-n="${i}"></canvas><small>${t}</small><h3>${name} ${icon("arrow-up-right")}</h3>${short}<div class="tags">${studies[i][2]}</div></button>`
          : "",
      )
      .join("");
    $("#results").textContent = $("#cards").children.length
      ? ""
      : "No matches. Try another keyword or choose All.";
    document.querySelectorAll(".card canvas").forEach(draw);
    icons();
  };
}
function draw(c) {
  const n = +c.dataset.n,
    ctx = c.getContext("2d");
  ctx.fillStyle = ["#194be1", "#063d3d", "#49209b", "#872c13"][n];
  ctx.fillRect(0, 0, 960, 320);
  for (let j = 0; j < 44; j++) {
    ctx.beginPath();
    ctx.strokeStyle = ["#b7ebff", "#89ffda", "#e5bfff", "#ffd68d"][n];
    ctx.globalAlpha = 0.25 + j / 72;
    ctx.lineWidth = 1.7;
    for (let x = 0; x <= 960; x += 3) {
      let t = x / 960,
        q = j / 44;
      let y = [
        145 +
          q * 75 +
          Math.sin(t * 12 + q * 2) * 90 -
          160 * Math.exp(-((t - 0.48) ** 2) * 950),
        160 + Math.cos(t * 8 + q * 3) * 125 * Math.sin(t * 5 + q),
        160 + 100 * Math.sin(t * 30 + q) * Math.cos(t * 3) + q * 46,
        150 + Math.sin(t * 9 + q * 4) * 100 + Math.cos(t * 25 + q) * 25,
      ][n];
      ctx.lineTo(x, y);
    }
    ctx.stroke();
  }
}
$("#filters button").click();
const authors = [
  "Yashraj Sharma, Suvajit Majhi, Rekharani Mahanta, Avik Kumar Das, Apurba Nandi",
  "Bhaskar Nandi, Yashraj Sharma, Mridul Ghosh, Maria Zdimalova, Suvajit Majhi, Kingshuk Chatterjee, Trisha Bej, Sk Md Obaidullah, Soumit Chowdhury",
  null,
  "Bhaskar Nandi, Trisha Bej, Soumit Chowdhury, Yashraj Sharma, Suvajit Majhi, Kalyan Mahata, Anirban Goswam, Nabin Ghoshal",
];
const citations = projects.map((p, i) =>
  [
    authors[i],
    p[5],
    p[6],
    i === 1
      ? "22, 193–205. doi:10.37394/232014.2026.22.17"
      : i === 0
        ? paperLinks[i]
        : "",
  ]
    .filter(Boolean)
    .join(". "),
);
$("#papers").innerHTML = [1, 0, 3]
  .map(
    (i) =>
      `<article class="box"><small>Published · ${projects[i][6]}</small><h3>${projects[i][5]}</h3>${authors[i] ? "<div>" + authors[i] + "</div>" : ""}<h4>Abstract</h4><p>${studies[i][1]} ${cases[i][3].split(" The GlucoCare")[0]}</p><div class="links">${publication(i)}<button onclick="copyText(this,citations[${i}])">Copy citation ${icon("copy")}</button></div></article>`,
  )
  .join("");
async function copyText(btn, str) {
  try {
    await navigator.clipboard.writeText(str);
    let old = btn.innerHTML;
    btn.disabled = true;
    btn.textContent = "Copied";
    setTimeout(() => {
      btn.innerHTML = old;
      btn.disabled = false;
    }, 1600);
  } catch {
    prompt("Copy this text", str);
  }
}
$("#education").innerHTML = [
  [
    "2023 – 2027",
    "B.Tech in CSE (IoT, Cyber Security & Blockchain Technology)",
    "Institute of Engineering & Management, Kolkata",
    "8.71 GPA through semester 6",
  ],
  ["2023", "Higher Secondary", "Chittaranjan High School", "84.80%"],
  ["2021", "Secondary", "Chittaranjan High School", "91.28%"],
]
  .map(
    ([y, t, s, g]) =>
      `<div class=row><small>${y}</small><div><strong>${t}</strong><br>${s}</div><b>${g}</b></div>`,
  )
  .join("");
$("#certs").innerHTML =
  `<p><strong>Executive Professional Certification Program in Generative AI &amp; Machine Learning</strong><br>IITI DRISHTI CPS Foundation, IIT Indore · 2026<br><a class="link" href="assets/IITI-DRISHTI.pdf" target="_blank" rel="noopener">View certificate (PDF) ↗</a></p><p><strong>Google AI Essentials</strong><br>Coursera · 2025</p><p><strong>Python for Data Science</strong><br>NPTEL · Jan–Feb 2024 · 4 weeks<br><a class="link" href="assets/NPTEL-Python.pdf" target="_blank" rel="noopener">View certificate (PDF) ↗</a></p>`;
$("#awards").innerHTML =
  "<p>HackForge finalist · Jadavpur University, Salt Lake Campus · 2026</p><p>Award of Merit for Academic Excellence · WBCSEDCL · 2024</p><p>Ranked 11th among first-year B.Tech students · 2024</p>";
function theme(d) {
  document.body.classList.toggle("dark", d);
  $("#theme").innerHTML = icon(d ? "sun" : "moon");
  icons();
}
try {
  theme(localStorage.theme !== "light");
} catch {
  theme(true);
}
$("#theme").onclick = () => {
  theme(!document.body.classList.contains("dark"));
  try {
    localStorage.theme = document.body.classList.contains("dark")
      ? "dark"
      : "light";
  } catch {}
};
function menu(open) {
  $("nav").classList.toggle("open", open);
  $("#menu").setAttribute("aria-expanded", open);
}
$("#menu").onclick = () => menu(!$("nav").classList.contains("open"));
$("header").onclick = (e) => {
  if (e.target.closest("a")) menu(false);
};
$("#copy").onclick = async () => {
  try {
    await navigator.clipboard.writeText("2004majhi@gmail.com");
    $("#copy").textContent = "Copied";
    setTimeout(() => {
      $("#copy").innerHTML = icon("copy");
      icons();
    }, 1800);
  } catch {
    prompt("Copy email", "2004majhi@gmail.com");
  }
};
const all = (s) => [...document.querySelectorAll(s)];
$("#socials").innerHTML = $(".social").outerHTML;
function message(send) {
  const f = $("#message");
  for (const el of f.querySelectorAll("input,textarea"))
    el.setCustomValidity(el.value.trim() ? "" : "Please fill out this field.");
  if (!f.reportValidity()) return;
  const d = Object.fromEntries(new FormData(f)),
    body = d.message.trim() + "\n\n" + d.name.trim() + "\n" + d.email.trim();
  if (send) {
    $("#notice").textContent =
      "Send from your email app. If it didn’t open, copy the message and email me directly.";
    location.href =
      "mailto:2004majhi@gmail.com?subject=" +
      encodeURIComponent("Portfolio enquiry from " + d.name) +
      "&body=" +
      encodeURIComponent(body);
  } else copyText($("#draft"), body);
}
$("#message").oninput = (e) => e.target.setCustomValidity("");
$("#message").onsubmit = (e) => {
  e.preventDefault();
  message(true);
};
$("#draft").onclick = () => message(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("open")) {
    menu(false);
    $("#menu").focus();
  }
});
const motion = matchMedia("(prefers-reduced-motion: reduce)");
let paused = motion.matches;
const cloud = $("#cloud"),
  ctx = cloud.getContext("2d");
const { sin, cos, PI } = Math;
const tau = PI * 2,
  N = 328;
const vertices = Array.from({ length: N }, (_, i) => {
  const y = 1 - (2 * (i + 0.5)) / N,
    r = Math.sqrt(1 - y * y),
    a = i * 2.39996323;
  return [r * cos(a), y, r * sin(a)];
});
const edges = [];
vertices.forEach(([x, y, z], i) => {
  for (let j = 0; j < i; j++) {
    const [u, v, w] = vertices[j];
    if ((x - u) ** 2 + (y - v) ** 2 + (z - w) ** 2 < 0.057) edges.push([i, j]);
  }
});
cloud.width = cloud.height = 950;
const light = ctx.createRadialGradient(405, 390, 10, 475, 475, 334);
light.addColorStop(0, "#277cff0c");
light.addColorStop(0.83, "#354eff29");
light.addColorStop(0.96, "#814dff52");
light.addColorStop(1, "#6148ff00");
const beam = ctx.createLinearGradient(130, 280, 805, 610);
beam.addColorStop(0, "#36dbff");
beam.addColorStop(0.46, "#6b9aff");
beam.addColorStop(1, "#cf77ff");
let time = 0,
  last = 0,
  raf = 0,
  px = 0,
  py = 0,
  tx = 0,
  ty = 0;
function dot(x, y, r) {
  ctx.beginPath();
  ctx.arc(x, y, r, 0, tau);
  ctx.fill();
}
function paint() {
  ctx.clearRect(0, 0, 950, 950);
  const a = time * 0.29 + px,
    b = 0.32 * sin(time * 0.47) + py,
    ca = cos(a),
    sa = sin(a),
    cb = cos(b),
    sb = sin(b);
  ctx.globalAlpha = 1;
  ctx.fillStyle = light;
  dot(475, 475, 334);
  ctx.strokeStyle = beam;
  ctx.fillStyle = beam;
  const points = vertices.map(([x, y, z], i) => {
    const u = x * ca - z * sa,
      d = x * sa + z * ca,
      v = y * cb - d * sb,
      w = d * cb + y * sb;
    const f = (310 + 5 * sin(5 * x + time * 2 + 3 * y)) / (1 - w * 0.19);
    return [475 + u * f, 475 + v * f, w];
  });
  for (const [i, j] of edges) {
    const [x, y, z] = points[i],
      [u, v, w] = points[j];
    ctx.globalAlpha = z < -0.1 ? 0.12 : 0.38 + 0.28 * w;
    ctx.lineWidth = 1.4 + 0.75 * z;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.stroke();
  }
  for (let i = 0; i < N; i++) {
    const [x, y, z] = points[i];
    ctx.globalAlpha = 0.55 + 0.45 * z;
    dot(x, y, 2.8 + z * 1.7);
    if (i % 14 === 0) {
      ctx.globalAlpha = 0.17;
      dot(x, y, 12 + 4 * cos(time * 3 + i));
      ctx.globalAlpha = 0.95;
      ctx.fillStyle = "#e2f9ff";
      dot(x, y, 4);
      ctx.fillStyle = beam;
    }
  }
  for (let j = 0; j < 3; j++) {
    ctx.save();
    ctx.translate(475, 475);
    ctx.rotate(-0.55 + j * 1.03 + sin(time * 0.38) * 0.15);
    const r = 449 - j * 17,
      h = 120 + j * 26 + 32 * cos(time * 0.61 + j),
      p = time * (0.84 + j * 0.27) + 2 * j;
    ctx.lineWidth = 2;
    ctx.strokeStyle = ["#56bcff", "#9676ff", "#6bf4ff"][j];
    for (let k = 0; k < 2; k++) {
      ctx.globalAlpha = k ? 0.14 : 0.65;
      ctx.beginPath();
      ctx.ellipse(0, 0, r, h, 0, k * PI, (k + 1) * PI);
      ctx.stroke();
    }
    ctx.globalAlpha = 0.95;
    ctx.shadowColor = ctx.strokeStyle;
    ctx.shadowBlur = 20;
    ctx.fillStyle = "#efffff";
    dot(r * cos(p), h * sin(p), 7);
    ctx.restore();
  }
  ctx.globalAlpha = 1;
}
function frame(t) {
  if (paused) return;
  if (t - last > 30) {
    time += Math.min(0.07, (t - last) / 1000);
    last = t;
    px += (tx - px) * 0.07;
    py += (ty - py) * 0.07;
    if (cloud.getBoundingClientRect().bottom > 0) paint();
  }
  raf = requestAnimationFrame(frame);
}
cloud.onpointermove = (e) => {
  tx = (e.offsetX / cloud.clientWidth - 0.5) * 1.3;
  ty = (e.offsetY / cloud.clientHeight - 0.5) * 0.9;
};
cloud.onpointerleave = () => {
  tx = ty = 0;
};
let timer,
  role = 0,
  pos = 0,
  reverse = false;
const roles = [
  "Aspiring AI/ML Engineer",
  "B.Tech CSE Student",
  "Data Science Enthusiast",
  "Research Enthusiast",
  "Published Co-Author",
  "Global Intern at AIT, Thailand",
];
function type() {
  if (paused) return;
  pos += reverse ? -1 : 1;
  $("#type").textContent = roles[role].slice(0, pos) || " ";
  if (pos === roles[role].length) {
    reverse = true;
    timer = setTimeout(type, 2400);
    return;
  }
  if (!pos) {
    role = (role + 1) % roles.length;
    reverse = false;
  }
  timer = setTimeout(type, reverse ? 45 : 88);
}
function setMotion() {
  cancelAnimationFrame(raf);
  clearTimeout(timer);
  $("#motion").textContent = paused ? "▶" : "Ⅱ";
  $("#motion").setAttribute(
    "aria-label",
    paused ? "Play animation" : "Pause animation",
  );
  document.body.classList.toggle("still", paused);
  if (!paused) {
    raf = requestAnimationFrame(frame);
    type();
  } else $("#type").textContent = roles[role];
}
$("#motion").onclick = () => {
  paused = !paused;
  setMotion();
};
motion.onchange = () => {
  paused = motion.matches;
  setMotion();
};
paint();
setMotion();
const reveal = new IntersectionObserver((es) =>
  es.forEach((e) => {
    if (!e.isIntersecting) return;
    e.target.classList.add("seen");
    reveal.unobserve(e.target);
    if (e.target.id === "about" && !paused)
      all(".stats b").forEach((el) => {
        const n = el.textContent,
          start = performance.now();
        function count(t) {
          const q = Math.min(1, Math.max(0, (t - start) / 750));
          el.textContent =
            q === 1 ? n : (Number(n) * q).toFixed(n.includes(".") ? 2 : 0);
          if (q < 1) requestAnimationFrame(count);
        }
        requestAnimationFrame(count);
      });
  }),
);
all(
  "section,details,#skillset article,#papers article,#education .row,figure,#message",
).forEach((e) => reveal.observe(e));
const links = all("nav a");
function track() {
  const height = document.documentElement.scrollHeight - innerHeight;
  $("#meter").style.width = (100 * scrollY) / height + "%";
  let active = links
    .filter((a) => $(a.hash).getBoundingClientRect().top < 135)
    .pop();
  if (scrollY >= height - 4) active = links.at(-1);
  links.forEach((a) =>
    a === active
      ? a.setAttribute("aria-current", "location")
      : a.removeAttribute("aria-current"),
  );
}
addEventListener("scroll", track, { passive: true });
track();
$("#cards").onpointermove = (e) => {
  let b = e.target.closest(".card");
  if (!b || paused || e.pointerType === "touch") return;
  const r = b.getBoundingClientRect();
  b.style.transform =
    "perspective(950px) rotateY(" +
    ((e.clientX - r.left) / r.width - 0.5) * 8 +
    "deg) rotateX(" +
    (0.5 - (e.clientY - r.top) / r.height) * 8 +
    "deg)";
};
$("#cards").onpointerout = (e) => {
  let b = e.target.closest(".card");
  if (b && !b.contains(e.relatedTarget)) b.style.transform = "";
};
icons();
