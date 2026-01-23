function Gameboard(){
    const board = [];
    for(let row = 0; row < 3; row++){
        board[row] = [];
        for(let col = 0; col < 3; col++){
            board[row][col] = null;
        }
    }

    const getBoard = () => console.log(board);

    const mark = (row, column, player) => {
        if(row < 3 && row >= 0 && column >= 0 && column < 3){
            board[row][column] = player.symbol;
        }
    }

    return{
        getBoard,
        mark
    }
}

function Game(){
    const board = Gameboard();
    const players = [
        {
            name: 'P1',
            symbol: 'X',
            streak: 0
        },
        {
            name: 'P2',
            symbol: 'O',
            streak: 0
        }
    ]
    let activeplayer = players[0];
    
    const getActive = () => activeplayer;

    const switchPlayer = () => {
        activeplayer = (activeplayer === players[0]) ? players[1] : players[0];
    }

    const printRound = () => {
        board.getBoard;
        console.log(`${getActive().name}'s turn : `);
    }

    const playTurn = (row, col) => {
        console.log(`Player ${getActive().name} marks the board : `);
        board.mark(row, col, getActive());
        switchPlayer();
        printRound();
    };
}