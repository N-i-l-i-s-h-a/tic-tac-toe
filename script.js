function Gameboard(){
    const board = [];
    for(let row = 0; row < 3; row++){
        board[row] = [];
        for(let col = 0; col < 3; col++){
            board[row].push(Cell());
        }
    }
}

function Cell(){
    let value = null;
    const mark = (symbol) => {
        value = symbol; 
    };
    const getValue = () => value;

    return{
        mark,
        getValue
    };
}