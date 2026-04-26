let votesA = 0;
let votesB = 0;

function vote(candidate) {
    if (candidate === 'A') {
        votesA++;
        document.getElementById("voteA").innerText = votesA;
    } else {
        votesB++;
        document.getElementById("voteB").innerText = votesB;
    }

    alert("Vote submitted successfully!");
}

function showWinner() {
    let result = "";

    if (votesA > votesB) {
        result = "Candidate A is the Winner!";
    } else if (votesB > votesA) {
        result = "Candidate B is the Winner!";
    } else {
        result = "It's a Tie!";
    }

    document.getElementById("winner").innerText = result;
}