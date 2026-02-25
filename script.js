const container = document.getElementById('container');

function createSection(className, contentHTML) {
    const div = document.createElement('div');
    div.className = className;
    div.innerHTML = contentHTML;
    return div;
}

const leftCol = createSection('column left-col', `
    <div class="profile-container">
        <img src="picture.jpg" alt="Profile" class="profile-img">
    </div>
    <h1>Niko Manalo</h1>
    <p class="subtitle">FULL STACK DEVELOPER</p>
    
    <div class="personal-info">
        <h3>Contact Me</h3>
        <p>📞 +63 967 676 7676</p>
        <p>📍 Laug, Mexico, Pampanga</p>
    </div>

    <div class="personal-info bio-section">
        <h3>Details About Me</h3>
        <p>I am an aspiring full stack developer with a strong foundation in both frontend and backend technologies.
         I enjoy designing responsive user interfaces, developing secure APIs, and working with databases to build complete, scalable web applications.
          I am driven by problem-solving and continuous improvement.</p>
    </div>
`);

const midCol = createSection('column mid-col',`
    <div class="main-section">
        <h3>Education</h3>
         <p>Laug Elementary School <strong>(2011-2017)</strong></p>
         <p>San Carlos San Luis National Highschool <strong>(2017-2021)</strong></p>
         <p><strong>General Academic Strand</strong><br>
         Next Generation Technological College (2021-2023)</p>
         <p><strong>Bachelor of Information Technology</strong><br>
         Saint Mary's Angels College of Pampanga (2023-2026)</p>
    </div>
    
    <div class="divider"></div>

    <div class="main-section">
        <h3>Family Background</h3>
        <p><strong>Father:</strong>Manalo Nicolas </p>
        <p><strong>Mother:</strong> Manalo Arlene</p>
        <p><strong>Sister:</strong> Manalo Sheen Nicole</p>
    </div>
    
    <div class="divider"></div>

    <div class="main-section">
        <h3>Residential Details</h3>
        <p>Purok5 #123 <br>
       Laug Mexico Pampanga</p>
    </div>

    <div class="divider"></div>

    <div class="main-section motto-section">
        <h3>Motto</h3>
        <p class="motto-text">"The best way to predict your future is to create it"</p>
    </div>
`);

container.appendChild(leftCol);
container.appendChild(midCol);