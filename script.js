// State Management
let currentPhase = 1;
let totalPhases = 5;
let guidedExercisesDone = 0;
let independentScore = 0;
let independentAnswered = 0;

// Independent Practice Data
const independentProblems = [
    { question: 'Triangle: (x+30)°, (2x)°, (x+10)°. Find x.', answer: 35 },
    { question: 'Exterior: 130°. Remote interiors: 50° and x°. Find x.', answer: 80 },
    { question: 'Triangle: 40°, 65°, x°. Find x.', answer: 75 },
    { question: 'Right triangle: 90°, (2x+10)°, (x+5)°. Find x.', answer: 25 },
    { question: 'Exterior: (3x+15)°. Remote interiors: x° and (x+25)°. Find x.', answer: 10 },
    { question: 'Isosceles: Two angles are 70° each. Find the third.', answer: 40 },
    { question: 'Triangle angles in ratio 1:2:3. Find the largest.', answer: 90 },
    { question: 'Exterior at smallest angle of 40°, 60°, 80° triangle.', answer: 140 },
    { question: 'Triangle: (5x)°, (3x+10)°, (2x-10)°. Find x.', answer: 18 },
    { question: 'Exterior: 156°. Remote interiors are equal. Find one.', answer: 78 },
    { question: 'Equilateral triangle: All angles equal. Find one angle.', answer: 60 },
    { question: 'Exterior: (2x+40)°. Remote interiors: 65° and 35°. Find x.', answer: 30 },
    { question: 'Triangle: (4x-20)°, (2x+10)°, 70°. Find x.', answer: 20 },
    { question: 'Right triangle: One acute angle is twice the other. Find the larger.', answer: 60 },
    { question: 'Isosceles: Vertex angle is 50°. Find one base angle.', answer: 65 },
    { question: 'Exterior angle is 5 times adjacent interior. Find exterior.', answer: 150 },
    { question: 'Triangle angles in ratio 2:3:5. Find the smallest angle.', answer: 36 },
    { question: 'Two angles: 45° and 85°. Find exterior at third vertex.', answer: 130 },
    { question: 'Triangle: (3x+5)°, (2x+15)°, (x+10)°. Find x.', answer: 25 },
    { question: 'Isosceles: Base angles (2x+10)° each, vertex 40°. Find x.', answer: 30 }
];

let studentAnswers = {};

// Phase Navigation
function updateProgress() {
    const progress = ((currentPhase - 1) / (totalPhases - 1)) * 100;
    document.getElementById('progressFill').style.width = progress + '%';
    document.getElementById('progressText').textContent = Math.round(progress) + '%';

    document.querySelectorAll('.phase-dot').forEach((dot, index) => {
        dot.classList.remove('active', 'completed');
        if (index + 1 < currentPhase) {
            dot.classList.add('completed');
        } else if (index + 1 === currentPhase) {
            dot.classList.add('active');
        }
    });
}

function showPhase(phase) {
    document.querySelectorAll('.content-card').forEach(card => {
        card.classList.remove('active');
    });
    document.getElementById('phase' + phase).classList.add('active');
    currentPhase = phase;
    updateProgress();
}

function nextPhase() {
    if (currentPhase < totalPhases) {
        showPhase(currentPhase + 1);
    }
}

function prevPhase() {
    if (currentPhase > 1) {
        showPhase(currentPhase - 1);
    }
}

// Exercise 1: Multi-Step Interior Angles
// (2x+10) + 3x + (x+20) = 180 → 6x + 30 = 180 → x = 25
function checkStep1Ex1() {
    const input = document.getElementById('ex1-coef');
    const result = document.getElementById('ex1-result1');

    if (parseInt(input.value) === 6) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step1').classList.add('completed');
        document.getElementById('ex1-step2').classList.remove('hidden');
        document.getElementById('ex1-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (2x + 3x + x = ?x)';
    }
}

function checkStep2Ex1() {
    const input = document.getElementById('ex1-x');
    const result = document.getElementById('ex1-result2');

    if (parseInt(input.value) === 25) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step2').classList.remove('active');
        document.getElementById('ex1-step2').classList.add('completed');
        document.getElementById('ex1-step3').classList.remove('hidden');
        document.getElementById('ex1-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (180-30=150, 150÷6=?)';
    }
}

function checkStep3Ex1() {
    const input = document.getElementById('ex1-angle');
    const result = document.getElementById('ex1-result3');

    if (parseInt(input.value) === 75) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex1-step3').classList.remove('active');
        document.getElementById('ex1-step3').classList.add('completed');
        document.getElementById('ex1-step4').classList.remove('hidden');
        document.getElementById('ex1-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (3 × 25 = ?)';
    }
}

// Exercise 2: Combined Theorems
// 55 + x = 140 → x = 85, third = 180 - 55 - 85 = 40
function checkStep1Ex2() {
    const input = document.getElementById('ex2-x');
    const result = document.getElementById('ex2-result1');

    if (parseInt(input.value) === 85) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex2-step1').classList.add('completed');
        document.getElementById('ex2-step2').classList.remove('hidden');
        document.getElementById('ex2-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (140 - 55 = ?)';
    }
}

function checkStep2Ex2() {
    const input = document.getElementById('ex2-third');
    const result = document.getElementById('ex2-result2');

    if (parseInt(input.value) === 40) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex2-step2').classList.remove('active');
        document.getElementById('ex2-step2').classList.add('completed');
        document.getElementById('ex2-step3').classList.remove('hidden');
        document.getElementById('ex2-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (180 - 55 - 85 = ?)';
    }
}

// Exercise 3: Complex Algebraic
// (2x+5) + (x+15) = 4x - 10 → 3x + 20 = 4x - 10 → x = 30
function checkStep1Ex3() {
    const coef = document.getElementById('ex3-left-coef');
    const constant = document.getElementById('ex3-left-const');
    const result = document.getElementById('ex3-result1');

    if (parseInt(coef.value) === 3 && parseInt(constant.value) === 20) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step1').classList.add('completed');
        document.getElementById('ex3-step2').classList.remove('hidden');
        document.getElementById('ex3-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (2x + x = 3x, 5 + 15 = 20)';
    }
}

function checkStep2Ex3() {
    const input = document.getElementById('ex3-x');
    const result = document.getElementById('ex3-result2');

    if (parseInt(input.value) === 30) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step2').classList.remove('active');
        document.getElementById('ex3-step2').classList.add('completed');
        document.getElementById('ex3-step3').classList.remove('hidden');
        document.getElementById('ex3-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (20 + 10 = 30)';
    }
}

function checkStep3Ex3() {
    const input = document.getElementById('ex3-ext');
    const result = document.getElementById('ex3-result3');

    if (parseInt(input.value) === 110) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex3-step3').classList.remove('active');
        document.getElementById('ex3-step3').classList.add('completed');
        document.getElementById('ex3-step4').classList.remove('hidden');
        document.getElementById('ex3-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (4×30 - 10 = ?)';
    }
}

// Exercise 4: Isosceles Triangle
// 2x + (x+25) + (x+25) = 180 → 4x + 50 = 180 → x = 32.5
function checkStep1Ex4() {
    const input = document.getElementById('ex4-coef');
    const result = document.getElementById('ex4-result1');

    if (parseInt(input.value) === 4) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step1').classList.add('completed');
        document.getElementById('ex4-step2').classList.remove('hidden');
        document.getElementById('ex4-step2').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (2x + x + x = ?x)';
    }
}

function checkStep2Ex4() {
    const input = document.getElementById('ex4-x');
    const result = document.getElementById('ex4-result2');

    if (parseFloat(input.value) === 32.5) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step2').classList.remove('active');
        document.getElementById('ex4-step2').classList.add('completed');
        document.getElementById('ex4-step3').classList.remove('hidden');
        document.getElementById('ex4-step3').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (130 ÷ 4 = ?)';
    }
}

function checkStep3Ex4() {
    const input = document.getElementById('ex4-ext');
    const result = document.getElementById('ex4-result3');

    if (parseFloat(input.value) === 122.5) {
        result.className = 'result-badge correct';
        result.textContent = 'Correct!';
        document.getElementById('ex4-step3').classList.remove('active');
        document.getElementById('ex4-step3').classList.add('completed');
        document.getElementById('ex4-step4').classList.remove('hidden');
        document.getElementById('ex4-step4').classList.add('visible', 'active');
    } else {
        result.className = 'result-badge incorrect';
        result.textContent = 'Try again! (180 - 57.5 = ?)';
    }
}

// Complete Exercise
function completeExercise(exerciseNum) {
    guidedExercisesDone++;

    if (exerciseNum < 4) {
        document.getElementById('exercise' + exerciseNum).style.display = 'none';
        document.getElementById('exercise' + (exerciseNum + 1)).style.display = 'block';
    }

    if (guidedExercisesDone >= 4) {
        document.getElementById('phase3Next').disabled = false;
    }
}

// Independent Practice
function checkIndependent(problem) {
    const input = document.getElementById(`ind${problem}-input`);
    const resultEl = document.getElementById(`ind${problem}-result`);
    const submitBtn = input.parentElement.querySelector('.submit-btn');

    if (resultEl.textContent !== '') return;

    const userAnswer = parseFloat(input.value);
    const correctAnswer = independentProblems[problem - 1].answer;
    const isCorrect = userAnswer === correctAnswer;

    studentAnswers[problem] = {
        userAnswer: userAnswer,
        correctAnswer: correctAnswer,
        isCorrect: isCorrect,
        question: independentProblems[problem - 1].question
    };

    input.disabled = true;
    submitBtn.disabled = true;

    if (isCorrect) {
        resultEl.textContent = '✅';
        input.style.borderColor = '#10b981';
        input.style.backgroundColor = '#d1fae5';
        independentScore++;
    } else {
        resultEl.textContent = '❌';
        input.style.borderColor = '#ef4444';
        input.style.backgroundColor = '#fee2e2';
        // Show correct answer
        const correctSpan = document.createElement('span');
        correctSpan.style.color = '#10b981';
        correctSpan.style.marginLeft = '10px';
        correctSpan.style.fontWeight = '600';
        correctSpan.textContent = `(Answer: ${correctAnswer})`;
        resultEl.parentElement.appendChild(correctSpan);
    }

    independentAnswered++;
    document.getElementById('independentScore').textContent = independentScore;

    if (independentAnswered >= 20) {
        document.getElementById('finalScore').style.display = 'block';
        document.getElementById('finalScoreNumber').textContent = independentScore + '/20';
        document.getElementById('phase4Next').disabled = false;
        document.getElementById('finalIndScore').textContent = independentScore + '/20';
        document.getElementById('overallScore').textContent = (4 + independentScore) + '/24';
    }
}

// Print Results
function printResults() {
    const resultsContainer = document.getElementById('printIndependentResults');
    let resultsHTML = '';

    for (let i = 1; i <= 20; i++) {
        const problem = independentProblems[i - 1];
        const answer = studentAnswers[i];
        const isCorrect = answer ? answer.isCorrect : false;
        const userAns = answer ? answer.userAnswer : 'N/A';
        const correctAns = problem.answer;

        resultsHTML += `
            <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                <span>${i}. ${problem.question}</span>
                <span>${userAns} ${isCorrect ? '✓' : '✗ (Answer: ' + correctAns + ')'}</span>
            </div>
        `;
    }

    resultsContainer.innerHTML = resultsHTML;

    const totalCorrect = 4 + independentScore;
    const percentage = Math.round((totalCorrect / 24) * 100);
    document.getElementById('printFinalScore').textContent = totalCorrect + '/24';
    document.getElementById('printPercentage').textContent = percentage + '%';

    document.body.classList.remove('printing-worksheet');
    window.print();
}

// Print Worksheet
function printWorksheet() {
    document.body.classList.add('printing-worksheet');
    window.print();
    setTimeout(() => {
        document.body.classList.remove('printing-worksheet');
    }, 100);
}

// Restart Lesson
function restartLesson() {
    currentPhase = 1;
    guidedExercisesDone = 0;
    independentScore = 0;
    independentAnswered = 0;
    studentAnswers = {};

    // Reset Exercise displays
    document.getElementById('exercise1').style.display = 'block';
    document.getElementById('exercise2').style.display = 'none';
    document.getElementById('exercise3').style.display = 'none';
    document.getElementById('exercise4').style.display = 'none';

    // Reset all steps for all exercises
    const exerciseSteps = {
        1: 4,
        2: 3,
        3: 4,
        4: 4
    };

    for (let ex = 1; ex <= 4; ex++) {
        for (let step = 1; step <= exerciseSteps[ex]; step++) {
            const stepEl = document.getElementById(`ex${ex}-step${step}`);
            if (stepEl) {
                stepEl.classList.remove('completed', 'visible', 'active', 'hidden');
                if (step === 1) {
                    stepEl.classList.add('visible', 'active');
                } else {
                    stepEl.classList.add('hidden');
                }
            }
        }
    }

    // Reset inputs
    const inputs = [
        'ex1-coef', 'ex1-x', 'ex1-angle',
        'ex2-x', 'ex2-third',
        'ex3-left-coef', 'ex3-left-const', 'ex3-x', 'ex3-ext',
        'ex4-coef', 'ex4-x', 'ex4-ext'
    ];
    inputs.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.value = '';
    });

    // Reset result badges
    const resultBadges = [
        'ex1-result1', 'ex1-result2', 'ex1-result3',
        'ex2-result1', 'ex2-result2',
        'ex3-result1', 'ex3-result2', 'ex3-result3',
        'ex4-result1', 'ex4-result2', 'ex4-result3'
    ];
    resultBadges.forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.className = 'result-badge';
            el.textContent = '';
        }
    });

    // Reset independent practice
    for (let i = 1; i <= 20; i++) {
        const input = document.getElementById(`ind${i}-input`);
        const resultEl = document.getElementById(`ind${i}-result`);
        const submitBtn = input.parentElement.querySelector('.submit-btn');

        input.disabled = false;
        input.value = '';
        input.style.borderColor = '#e2e8f0';
        input.style.backgroundColor = '#fff';
        submitBtn.disabled = false;
        resultEl.textContent = '';

        // Remove any added "correct answer" spans
        const container = resultEl.parentElement;
        const addedSpans = container.querySelectorAll('span[style*="color: rgb(16, 185, 129)"]');
        addedSpans.forEach(span => span.remove());
    }

    document.getElementById('independentScore').textContent = '0';
    document.getElementById('finalScore').style.display = 'none';
    document.getElementById('phase3Next').disabled = true;
    document.getElementById('phase4Next').disabled = true;

    showPhase(1);
}

// Allow Enter key to submit in exercises
function setupEnterKeyListeners() {
    // Independent practice
    for (let i = 1; i <= 20; i++) {
        const input = document.getElementById(`ind${i}-input`);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    checkIndependent(i);
                }
            });
        }
    }

    // Guided practice inputs
    const guidedInputs = [
        { id: 'ex1-coef', fn: checkStep1Ex1 },
        { id: 'ex1-x', fn: checkStep2Ex1 },
        { id: 'ex1-angle', fn: checkStep3Ex1 },
        { id: 'ex2-x', fn: checkStep1Ex2 },
        { id: 'ex2-third', fn: checkStep2Ex2 },
        { id: 'ex3-left-const', fn: checkStep1Ex3 },
        { id: 'ex3-x', fn: checkStep2Ex3 },
        { id: 'ex3-ext', fn: checkStep3Ex3 },
        { id: 'ex4-coef', fn: checkStep1Ex4 },
        { id: 'ex4-x', fn: checkStep2Ex4 },
        { id: 'ex4-ext', fn: checkStep3Ex4 }
    ];

    guidedInputs.forEach(item => {
        const input = document.getElementById(item.id);
        if (input) {
            input.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    item.fn();
                }
            });
        }
    });
}

// Initialize on DOM load
document.addEventListener('DOMContentLoaded', function() {
    updateProgress();
    setupEnterKeyListeners();

    // Phase dot click navigation
    document.querySelectorAll('.phase-dot').forEach(dot => {
        dot.addEventListener('click', () => {
            const phase = parseInt(dot.dataset.phase);
            if (phase <= currentPhase || dot.classList.contains('completed')) {
                showPhase(phase);
            }
        });
    });
});
