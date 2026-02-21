function toggleSidebar(){
    document.getElementById("sidebar").classList.toggle("collapsed");
}

function toggleTheme(){
    document.body.classList.toggle("light-mode");
}

function predict(){
    const study = document.getElementById("study").value;
    const sleep = document.getElementById("sleep").value;
    const stress = document.getElementById("stress").value;

    fetch("/predict",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body: JSON.stringify({
            study: study,
            sleep: sleep,
            stress: stress
        })
    })
    .then(res => res.json())
    .then(data => {
        document.getElementById("burnoutResult").innerText = data.burnout;
        document.getElementById("cgpaResult").innerText = data.cgpa;

        new Chart(document.getElementById("chart"),{
            type:"bar",
            data:{
                labels:["Burnout","CGPA"],
                datasets:[{
                    label:"Prediction",
                    data:[data.burnout, data.cgpa],
                }]
            }
        });
    });
}