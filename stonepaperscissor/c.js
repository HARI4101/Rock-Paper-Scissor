        const playerChoiceEl = document.getElementById('playerChoice');
        const computerChoiceEl = document.getElementById('computerChoice');
        const resultEl = document.getElementById('result');
        const playerScoreEl = document.getElementById('playerScore');
        const computerScoreEl = document.getElementById('computerScore');
        const playerArea = document.getElementById('playerArea');
        const computerArea = document.getElementById('computerArea');
        const playerScoreBox = document.getElementById('playerScoreBox');
        const computerScoreBox = document.getElementById('computerScoreBox');
        
        let playerScore = 0;
        let computerScore = 0;
        const choices = ['Rock', 'Paper', 'Scissors'];
        const choiceIcons = {
            'Rock': 'fas fa-fist-raised',
            'Paper': 'fas fa-hand-paper',
            'Scissors': 'fas fa-hand-scissors'
        };
        
       
        function game(playerChoice) {
           
            resultEl.classList.remove('show', 'win', 'lose', 'tie');
            playerChoiceEl.innerHTML = `<i class="${choiceIcons[playerChoice]}"></i>`;
            playerChoiceEl.classList.add('show');
            playerArea.classList.add('active');
            const computerChoice = choices[Math.floor(Math.random() * 3)];
            setTimeout(() => {
                computerChoiceEl.innerHTML = `<i class="${choiceIcons[computerChoice]}"></i>`;
                computerChoiceEl.classList.add('show');
                computerArea.classList.add('active');
                
              
                determineWinner(playerChoice, computerChoice);
            }, 500);
        }
       
        function determineWinner(player, computer) {
            let result = '';
            
            if (player === computer) {
                result = "It's a Tie!";
                resultEl.className = 'result tie';
            } else if (
                (player === 'Rock' && computer === 'Scissors') ||
                (player === 'Paper' && computer === 'Rock') ||
                (player === 'Scissors' && computer === 'Paper')
            ) {
                result = "You Win!";
                resultEl.className = 'result win';
                playerScore++;
                playerScoreBox.classList.add('active');
                setTimeout(() => playerScoreBox.classList.remove('active'), 1000);
            } else {
                result = "Computer Wins!";
                resultEl.className = 'result lose';
                computerScore++;
                computerScoreBox.classList.add('active');
                setTimeout(() => computerScoreBox.classList.remove('active'), 1000);
            }
            setTimeout(() => {
                resultEl.textContent = result;
                resultEl.classList.add('show', 'bounce');
                animateValue(playerScoreEl, parseInt(playerScoreEl.textContent), playerScore, 500);
                animateValue(computerScoreEl, parseInt(computerScoreEl.textContent), computerScore, 500);
            }, 700);
        }
      
        function animateValue(element, start, end, duration) {
            let startTimestamp = null;
            const step = (timestamp) => {
                if (!startTimestamp) startTimestamp = timestamp;
                const progress = Math.min((timestamp - startTimestamp) / duration, 1);
                const value = Math.floor(progress * (end - start) + start);
                element.textContent = value;
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
        function resetGame() {
            playerScore = 0;
            computerScore = 0;
            
            playerScoreEl.textContent = '0';
            computerScoreEl.textContent = '0';
            
            resultEl.textContent = 'Choose your move!';
            resultEl.className = 'result';
            
            playerChoiceEl.innerHTML = '<i class="fas fa-question"></i>';
            playerChoiceEl.classList.remove('show');
            playerArea.classList.remove('active');
            
            computerChoiceEl.innerHTML = '<i class="fas fa-question"></i>';
            computerChoiceEl.classList.remove('show');
            computerArea.classList.remove('active');
            document.querySelector('.container').classList.add('pulse');
            setTimeout(() => {
                document.querySelector('.container').classList.remove('pulse');
            }, 500);
        }