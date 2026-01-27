// Factory function for Gameboard object that reveals three functions- resetBoard, getBoard and mark
function Gameboard(){

    const board = [];

    const resetBoard = () => {
        for(let row = 0; row < 3; row++){
            board[row] = [];
            for(let col = 0; col < 3; col++){
                board[row][col] = '...';
            }
        }
    };

    const getBoard = () => board;

    const mark = (row, column, player) => {
        if(row < 3 && row >= 0 && column >= 0 && column < 3 && board[row][column] === '...'){
            board[row][column] = player.symbol;
            return true;
        }
        else{
            return false;
        }
    };

    return{
        resetBoard,
        getBoard,
        mark
    };
}

//Function Game contains game logic such as playing turn, switching player, checking for win/tie, exit and play again.
//Exposed functions are playTurn, exit and playAgain,
function GameController() {

    const board = Gameboard();
    board.resetBoard();

    const players = [
        {
            name: 'Player-X',
            symbol: 'X'
        },
        {
            name: 'Player-O',
            symbol: 'O'
        }
    ]

    let activeplayer = players[0];

    let winner = players[0];
    
    const getActive = () => activeplayer;

    const switchPlayer = () => {
        activeplayer = (activeplayer === players[0]) ? players[1] : players[0];
    };

    const printRound = () => {
        console.log(board.getBoard());
        console.log(`${getActive().name}'s turn : `);
    };

    const checkWin = (symbol) => {
        const boardArray = board.getBoard();
        for(let r = 0; r < 3; r++){
            let streakr = 0, streakc = 0;
            for(let c = 0; c < 3; c++){
                if(boardArray[r][c] === symbol){
                    streakr++;
                }
                if(boardArray[c][r] === symbol){
                    streakc++;
                }
            }
            if(streakr === 3 || streakc === 3) {   
                return true;
            }
        }
        if((boardArray[0][0] === boardArray[1][1] &&
            boardArray[1][1] === boardArray[2][2] && 
            boardArray[1][1] === symbol) || 
            (boardArray[0][2] === boardArray[1][1] && 
            boardArray[1][1] === boardArray[2][0] && 
            boardArray[1][1] === symbol)){
            return true;
        }
        return false;
    }

    const checkTie = () => {
        for(let r = 0; r < 3; r++){
            for(let c = 0; c < 3; c++){
                if(board.getBoard()[r][c] === '...'){
                    return false;
                }
            }
        }
        return true;
    }

    const exit = () => {
        return;
    }

    const playAgain = () => {
        board.resetBoard();
        activeplayer = winner;
        printRound();
    }

    const playTurn = (row, col) => {
        if (board.mark(row, col, getActive())) {
            start.markBoard(row, col, getActive().symbol);
            if(checkWin(getActive().symbol)){
                winner = getActive();
                console.log(`${activeplayer.name} won!`);
                start.displayResult(winner.name);
                console.log("Would you exit() or playAgain()?");
            }
            else if(checkTie()){
                console.log("It's a tie!");
                start.displayResult();
                console.log("Would you exit() or playAgain()?");
            }
            else{
                switchPlayer();
                printRound();
            }
        } 
        else {
            console.log("Invalid move! Spot taken or out of bounds. Try again.");
            printRound();
        }
    };

    printRound();

    return{
        playTurn,
        exit,
        playAgain
    };
};

//This factory function interacts with the DOM directly manipulating UI and rendering assets when the page loads
function GameDOM(){

    const game = GameController();
    const gameboard = document.createElement('div');
    gameboard.classList.add('gameboard');
    for(let i = 0; i < 3; i++){
        const row = document.createElement('div');
        row.classList.add('row');
        for(let j = 0; j < 3; j++){
            const cell = document.createElement('div');
            cell.dataset.x = i;
            cell.dataset.y = j;
            cell.classList.add('cell');
            row.appendChild(cell);
        }
        gameboard.appendChild(row);
    }

    gameboard.addEventListener('click', (event) => {
        const clickedCell = event.target;
        if (clickedCell.classList.contains('cell')) {
            const row = clickedCell.dataset.x;
            const col = clickedCell.dataset.y;
            game.playTurn(row, col);
        }
    });

    document.body.appendChild(gameboard);
    const markBoard = (row, col, symbol) => {
        const cells = document.querySelectorAll('.cell');
        for(const cell of cells){
            if(cell.dataset.x === row && cell.dataset.y === col){
                cell.textContent = `${symbol}`;
            }
        }
    }

    const displayResult = (winner = 'Tie') => {
        const result = document.createElement('div');
        result.classList.add('result');
        if(winner === 'Tie'){
            result.textContent = `It's a tie!`;
        }
        else{
            result.textContent = `${winner} won!`;
        }
        document.body.appendChild(result);
        result.addEventListener('click', () => {
            const cells = document.querySelectorAll('.cell');
            for(const cell of cells){
                cell.textContent = '';
            }
            result.remove();
            game.playAgain();
        });
    }

    return{
        markBoard,
        displayResult
    };
}

const start = GameDOM();