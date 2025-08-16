let board = document.getElementById("board");
let ctx = board.getContext("2d");
let cellWidth = 50;

let boardGame = [
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0],
    [0,0,0,0,0,0,0,0,0,0]
];

let revealBoard = [
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false]
]

let flagBoard = [
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false],
    [false,false,false,false,false,false,false,false,false,false]
]

window.onload = function(){
    board.width = cellWidth * 10;
    board.height = cellWidth * 10;

    drawBoard();
    drawBomb();
    drawNumber();
}

function drawBoard(){
    ctx.clearRect(0, 0, board.width, board.height);

    for(let row = 0; row < boardGame.length; row++){
        for(let col = 0; col < boardGame.length; col++){
            ctx.strokeStyle = "black";
            ctx.strokeRect(cellWidth * col, cellWidth * row, cellWidth, cellWidth);

            if(revealBoard[row][col]){
                let number = boardGame[row][col];
                if(number == 10){
                    let x = cellWidth * col + cellWidth / 2;
                    let y = cellWidth * row + cellWidth / 2;
                    ctx.beginPath();
                    ctx.fillStyle = "gray";
                    ctx.arc(x, y, (cellWidth - 6) / 2, 0, 2 * Math.PI);
                    ctx.fill();
                }
            }else if(flagBoard[row][col]){
                let rectX = cellWidth * col;
                let rectY = cellWidth * row;
                ctx.fillStyle = "red";
                ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);
            }
        }
    }
}

function drawBomb(){
    let position = [];
    let i = 0;
    let x, y;

    while(i < 15) {
        x = Math.floor(Math.random() * 10);
        y = Math.floor(Math.random() * 10);

        let duplicate = false;
        for(let j = 0; j < position.length; j++){
            if(position[j][0] == x && position[j][1] == y){
                duplicate = true;
                break;
            }
        }

        if(!duplicate){
            position.push([x, y]);
            i++;
        }
    }

    if(position.length > 0){
        position.forEach(([y, x]) => {
            boardGame[y][x] = 10;

            for(let row = -1; row <= 1; row++){
                for(let col = -1; col <= 1; col++){
                    let secondRow = y + row;
                    let secondCol = x + col;

                    if(secondRow >= 0 && secondRow < 10 && secondCol >= 0 && secondCol < 10 && boardGame[secondRow][secondCol] != 10){
                        boardGame[secondRow][secondCol] += 1;
                    }
                }
            }
        });
    }
}

function revealEmptyCells(row, col){
    // Pastikan berada di dalam batas grid
    if (row < 0 || row >= 10 || col < 0 || col >= 10) {
        return;
    }

    // Jika sel sudah terungkap atau ditandai bendera, abaikan
    if (revealBoard[row][col] || flagBoard[row][col]) {
        return;
    }

    // Ungkapkan sel
    revealBoard[row][col] = true;

    // Jika sel ini bukan 0, berhenti
    if (boardGame[row][col] != 0) {
        return;
    }

    // Lakukan rekursi untuk semua tetangga di sekitar (8 arah)
    revealEmptyCells(row - 1, col); // atas
    revealEmptyCells(row + 1, col); // bawah
    revealEmptyCells(row, col - 1); // kiri
    revealEmptyCells(row, col + 1); // kanan
    revealEmptyCells(row - 1, col - 1); // kiri atas
    revealEmptyCells(row - 1, col + 1); // kanan atas
    revealEmptyCells(row + 1, col - 1); // kiri bawah
    revealEmptyCells(row + 1, col + 1); // kanan bawah

}

board.addEventListener("contextmenu", (e) => {
    e.preventDefault();
    let position = board.getBoundingClientRect();
    let positionX = Math.floor((e.clientX - position.left) / cellWidth);
    let positionY = Math.floor((e.clientY - position.top) / cellWidth);

    if(!flagBoard[positionY][positionX]){
        flagBoard[positionY][positionX] = true;
        console.log(positionY, positionX)
    }else if(flagBoard[positionY][positionX]){
        flagBoard[positionY][positionX] = false;
    }

    drawBoard();
    drawNumber();
});

board.addEventListener("click", (e) => {
    e.preventDefault();
    let position = board.getBoundingClientRect();
    let positionX = Math.floor((e.clientX - position.left) / cellWidth);
    let positionY = Math.floor((e.clientY - position.top) / cellWidth);

    if(!revealBoard[positionY][positionX]){
        revealBoard[positionY][positionX] = true;
        if(boardGame[positionY][positionX] == 10){           
            drawBoard();
            drawNumber();
            // revealBoard.forEach(([y, x]) => {
            //     revealBoard[y, x] = true;
            // });
        }else if(boardGame[positionY][positionX] == 0){
            revealEmptyCells(positionY, positionX);
            drawBoard();
            drawNumber();
        }
        else{
            drawBoard();
            drawNumber();
        }
    }
});

function drawNumber(){
    for(let row = 0; row < boardGame.length; row++){
        for(let col = 0; col < boardGame.length; col++){
            if(revealBoard[row][col]){
                let number = boardGame[row][col];
                if(number != 0){
                    let x = cellWidth * col + cellWidth / 2;
                    let y = cellWidth * row + cellWidth / 2;
                    let rectX = cellWidth * col;
                    let rectY = cellWidth * row;
                    if(number == 1){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#0000FF";
                        ctx.fillText("1", x, y);
                    }
                    else if(number == 2){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#008000";
                        ctx.fillText("2", x, y);
                    }
                    else if(number == 3){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#FF0000";
                        ctx.fillText("3", x, y);
                    }
                    else if(number == 4){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#000080";
                        ctx.fillText("4", x, y);
                    }
                    else if(number == 5){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#800000";
                        ctx.fillText("5", x, y);
                    }
                    else if(number == 6){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#00FFFF";
                        ctx.fillText("6", x, y);
                    }
                    else if(number == 7){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#000000";
                        ctx.fillText("7", x, y);
                    }
                    else if(number == 8){
                        ctx.fillStyle = "#D3D3D3";
                        ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);

                        ctx.font = "36px sans-serif";
                        ctx.textAlign = "center";
                        ctx.textBaseline = "middle";
                        ctx.fillStyle = "#A9A9A9";
                        ctx.fillText("8", x, y);
                    }
                }else if(number == 0){
                    let rectX = cellWidth * col;
                    let rectY = cellWidth * row;
                    ctx.fillStyle = "#D3D3D3";
                    ctx.fillRect(rectX, rectY, cellWidth - 1, cellWidth - 1);
                }
            }
        }
    }
}
// let hasil
// function peter(a, b){
//     hasil = a + b;
//     return hasil;
// }
// let result;
// function sum(num1, num2){
//     result = num1 + num2;
//     return result;
// }

// let mySum = sum(2, 2);

// console.log(result);