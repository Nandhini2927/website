function openPage(section) {
    document.getElementById("hero").style.display = "none";
    const page = document.getElementById("page");
    page.style.display = "block";

    // ABOUT / CAREER OBJECTIVE
    if(section === "about") {
        page.innerHTML = `
        <div class="card">
            <h2>Career Objective</h2>
            <p>
            Aspiring Computer Science professional with hands-on experience in Java, Spring Boot, 
            Web Development, Python, and Data Science. Seeking a challenging role to leverage 
            technical expertise, problem-solving skills, and project experience to develop 
            innovative and efficient software solutions in a dynamic organization.
            </p>
        </div>`;
    }

    // EDUCATION
    if(section === "education") {
        page.innerHTML = `
        <div class="card">
            <h2>Education</h2>
            <h3>Panimalar Engineering College (2023-2027)</h3>
            <p>B.E Computer Science and Engineering</p>
            <p>CGPA: 8.8</p>
        </div>

        <div class="card">
            <h3>Govt. Model Hr Sec School, Krishnagiri (2022-2023)</h3>
            <p>Higher Secondary Certificate</p>
            <p>Percentage: 85%</p>
        </div>`;
    }

    // SKILLS
    if(section === "skills") {
        page.innerHTML = `
        <div class="card">
            <h2>Technical Skills</h2>

            <h3>Java</h3>
            <p>Strong understanding of object-oriented programming concepts and backend development fundamentals.</p>

            <h3>Spring Boot</h3>
            <p>Knowledge in building RESTful APIs and developing scalable backend applications.</p>

            <h3>SQL & MySQL</h3>
            <p>Experience in database design, writing queries, and managing relational databases.</p>

            <h3>Python</h3>
            <p>Used for data analysis, machine learning model building, and problem-solving tasks.</p>

            <h3>HTML, CSS, JavaScript</h3>
            <p>Developed responsive and interactive web applications with modern UI practices.</p>

            <h3>Machine Learning</h3>
            <p>Hands-on experience with NumPy, Pandas, Scikit-learn, data preprocessing, and model evaluation.</p>

            <h3>Problem Solving</h3>
            <p>Solved 150+ coding problems on LeetCode to strengthen algorithmic and logical thinking.</p>
        </div>`;
    }

    // INTERNSHIPS
    if(section === "internship") {
        page.innerHTML = `
        <div class="card">
            <h2>Internship 1.PRO 17 Analytics</h2>
            <p>
            Gained hands-on experience in front-end web development using HTML, CSS, and JavaScript.
            Developed responsive and interactive web pages focusing on user experience and clean UI design.
            Implemented DOM manipulation, event handling, and form validation using JavaScript.
            </p>
            <button onclick="window.open('https://drive.google.com/file/d/1CXav4myYUHNDXaKqzOxD7GwmdMpZcy0R/view')">
            View Certificate
            </button>
        </div>

        <div class="card">
            <h2>Internship 2.Kalaimakal Systems Limited</h2>
            <p>
            Completed hands-on training in Python programming and Data Science techniques.
            Worked on data cleaning, preprocessing, and analysis using Pandas, NumPy, and Matplotlib.
            Applied data-driven approaches to solve real-world problems and generate actionable insights.
            </p>
            <button onclick="window.open('https://drive.google.com/file/d/1IqNxtMLFerV1Sc77ycXjm-2UsVzJQQJx/view')">
            View Certificate
            </button>
        </div>`;
    }

    // PROJECTS
    if(section === "projects") {
        page.innerHTML = `
        <div class="card">
            <h2>Smart Crop Recommendation System</h2>
            <p>
            Machine Learning application that recommends suitable crops using soil and climate parameters.
            Implemented Random Forest model achieving 99.9% accuracy and deployed using Streamlit.
            </p>
            <button onclick="window.open('https://github.com/Nandhini2927/Smart-Crop-Recommendation')">
            View GitHub
            </button>
        </div>

        <div class="card">
            <h2>Student Performance Prediction</h2>
            <p>
            Developed ML model to predict student academic performance using preprocessing 
            and classification techniques to improve accuracy.
            </p>
            <button onclick="window.open('https://github.com/Nandhini2927/Student-Performance-Prediction')">
            View GitHub
            </button>
        </div>

        <div class="card">
            <h2>Weather Forecast Application</h2>
            <p>
            Built real-time weather web application using HTML, CSS, JavaScript 
            and integrated public Weather API for live weather data display.
            </p>
            <button onclick="window.open('https://github.com/Nandhini2927/Weather-App')">
            View GitHub
            </button>
        </div>`;
    }

    // ACHIEVEMENTS
    if(section === "achievements") {
        page.innerHTML = `
        <div class="card">
            <h2>Paper Presentation Winner</h2>
            <p>
            First Prize -Paper Presentation: Net Zero Buildings at SRM Institute of Science and Technology, 
            organized by Paper Pedia.
            </p>
            <button onclick="window.open('https://drive.google.com/file/d/1e39_PZE8uMmUBHHh_dL2y19lKC2-zvg0/view?usp=sharing')">
            View Certificate
            </button>

            <hr style="margin:30px 0;">

            <h3>LeetCode Problem Solving & Consistency</h3>

            <p>
            Demonstrated consistent practice in Data Structures and Algorithms by solving 
            150+ problems on LeetCode, focusing primarily on Arrays and Strings.
            </p>

            <p>Strong understanding of core techniques including:</p>

            <ul>
                <li>Array Manipulation and Optimization</li>
                <li>Two-Pointer Techniques</li>
                <li>Sliding Window Approach</li>
                <li>String Processing Based Problems</li>
            </ul>

            <p>
            Continuously learning and improving problem-solving skills to write 
            efficient and optimized solutions.
            </p>

            <br><br>

            <button onclick="window.open('https://leetcode.com/u/uUCy0TSrQy/')">
            Visit My LeetCode Profile
            </button>
        </div>`;
    }

    // CONTACT (UPDATED WITH HREF LINKS)
    if(section === "contact") {
        page.innerHTML = `
        <div class="card">
            <h2>Contact</h2>

            <p>Email: 
            <a href="mailto:nandhunandhini2927@gmail.com" target="_blank">
            nandhunandhini2927@gmail.com
            </a></p>

            <p>Phone: +91-7812882927</p>

            <p>LinkedIn: 
            <a href="https://www.linkedin.com/in/nandhini-m-3831ab2a0" target="_blank">
            Visit My LinkedIn
            </a></p>

            <p>GitHub: 
            <a href="https://github.com/Nandhini2927" target="_blank">
            Visit My GitHub
            </a></p>
        </div>`;
    }
}

function goHome() {
    document.getElementById("hero").style.display = "block";
    document.getElementById("page").style.display = "none";
}