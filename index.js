var start = document.getElementById("start");
var forwho = document.getElementById("forwho");
var reason = document.getElementById("reason");
var blacktime = document.getElementById("blacktime");
var whitetime = document.getElementById("whitetime");
var blacktimer = document.getElementById("blacktimer");
var whitetimer = document.getElementById("whitetimer");
var brook1 = document.getElementById("b-rook1");
var brook2 = document.getElementById("b-rook2");
var bknight1 = document.getElementById("b-knight1");
var bknight2 = document.getElementById("b-knight2");
var bbishop1 = document.getElementById("b-bishop1");
var bbishop2 = document.getElementById("b-bishop2");
var bqueen = document.getElementById("b-queen");
var bking = document.getElementById("b-king");
var wrook1 = document.getElementById("w-rook1");
var wrook2 = document.getElementById("w-rook2");
var wknight1 = document.getElementById("w-knight1");
var wknight2 = document.getElementById("w-knight2");
var wbishop1 = document.getElementById("w-bishop1");
var wbishop2 = document.getElementById("w-bishop2");
var wqueen = document.getElementById("w-queen");
var wking = document.getElementById("w-king");
var bpawn1 = document.getElementById("b-pawn1")
var bpawn2 = document.getElementById("b-pawn2")
var bpawn3 = document.getElementById("b-pawn3")
var bpawn4 = document.getElementById("b-pawn4")
var bpawn5 = document.getElementById("b-pawn5")
var bpawn6 = document.getElementById("b-pawn6")
var bpawn7 = document.getElementById("b-pawn7")
var bpawn8 = document.getElementById("b-pawn8")
var wpawn1 = document.getElementById("w-pawn1")
var wpawn2 = document.getElementById("w-pawn2")
var wpawn3 = document.getElementById("w-pawn3")
var wpawn4 = document.getElementById("w-pawn4")
var wpawn5 = document.getElementById("w-pawn5")
var wpawn6 = document.getElementById("w-pawn6")
var wpawn7 = document.getElementById("w-pawn7")
var wpawn8 = document.getElementById("w-pawn8")
var a1 = document.getElementById("a1");
var b1 = document.getElementById("b1");
var c1 = document.getElementById("c1");
var d1 = document.getElementById("d1");
var e1 = document.getElementById("e1");
var f1 = document.getElementById("f1");
var g1 = document.getElementById("g1");
var h1 = document.getElementById("h1");
var a2 = document.getElementById("a2");
var b2 = document.getElementById("b2");
var c2 = document.getElementById("c2");
var d2 = document.getElementById("d2");
var e2 = document.getElementById("e2");
var f2 = document.getElementById("f2");
var g2 = document.getElementById("g2");
var h2 = document.getElementById("h2");
var a3 = document.getElementById("a3");
var b3 = document.getElementById("b3");
var c3 = document.getElementById("c3");
var d3 = document.getElementById("d3");
var e3 = document.getElementById("e3");
var f3 = document.getElementById("f3");
var g3 = document.getElementById("g3");
var h3 = document.getElementById("h3");
var a4 = document.getElementById("a4");
var b4 = document.getElementById("b4");
var c4 = document.getElementById("c4");
var d4 = document.getElementById("d4");
var e4 = document.getElementById("e4");
var f4 = document.getElementById("f4");
var g4 = document.getElementById("g4");
var h4 = document.getElementById("h4");
var a5 = document.getElementById("a5");
var b5 = document.getElementById("b5");
var c5 = document.getElementById("c5");
var d5 = document.getElementById("d5");
var e5 = document.getElementById("e5");
var f5 = document.getElementById("f5");
var g5 = document.getElementById("g5");
var h5 = document.getElementById("h5");
var a6 = document.getElementById("a6");
var b6 = document.getElementById("b6");
var c6 = document.getElementById("c6");
var d6 = document.getElementById("d6");
var e6 = document.getElementById("e6");
var f6 = document.getElementById("f6");
var g6 = document.getElementById("g6");
var h6 = document.getElementById("h6");
var a7 = document.getElementById("a7");
var b7 = document.getElementById("b7");
var c7 = document.getElementById("c7");
var d7 = document.getElementById("d7");
var e7 = document.getElementById("e7");
var f7 = document.getElementById("f7");
var g7 = document.getElementById("g7");
var h7 = document.getElementById("h7");
var a8 = document.getElementById("a8");
var b8 = document.getElementById("b8");
var c8 = document.getElementById("c8");
var d8 = document.getElementById("d8");
var e8 = document.getElementById("e8");
var f8 = document.getElementById("f8");
var g8 = document.getElementById("g8");
var h8 = document.getElementById("h8");
var tiles = [
    a1, b1, c1, d1, e1, f1, g1, h1,
    a2, b2, c2, d2, e2, f2, g2, h2,
    a3, b3, c3, d3, e3, f3, g3, h3,
    a4, b4, c4, d4, e4, f4, g4, h4,
    a5, b5, c5, d5, e5, f5, g5, h5,
    a6, b6, c6, d6, e6, f6, g6, h6,
    a7, b7, c7, d7, e7, f7, g7, h7,
    a8, b8, c8, d8, e8, f8, g8, h8
];
var highlighted = document.getElementById("n");
var Allowed = [];
var moves = [];
var onlymoves = [];
var turn = "white";
var whitepieces = [
    wpawn1, wpawn2, wpawn3, wpawn4, wpawn5, wpawn6, wpawn7, wpawn8,
    wrook1, wknight1, wbishop1, wqueen, wking, wbishop2, wknight2, wrook2
]
var blackpieces = [
    bpawn1, bpawn2, bpawn3, bpawn4, bpawn5, bpawn6, bpawn7, bpawn8,
    brook1, bknight1, bbishop1, bqueen, bking, bbishop2, bknight2, brook2
]
var pieces = [
    bpawn1, bpawn2, bpawn3, bpawn4, bpawn5, bpawn6, bpawn7, bpawn8,
    brook1, bknight1, bbishop1, bqueen, bking, bbishop2, bknight2, brook2,
    wpawn1, wpawn2, wpawn3, wpawn4, wpawn5, wpawn6, wpawn7, wpawn8,
    wrook1, wknight1, wbishop1, wqueen, wking, wbishop2, wknight2, wrook2
]
var pieceontile = false;
tiles.forEach(tile => {
    pieceontile = false;
    pieces.forEach(piece => {
        if (piece.parentElement == tile){
            pieceontile = true;
        }
    });
    if (!pieceontile){
        tile.onmousedown = function(){reset()}
    }
});
blackpieces.forEach(piece => {
    piece.onmousedown = "";
});
whitepieces.forEach(piece => {
    piece.onmousedown = function(){highlight(this)};
});
var blackkingsquare = e8;
var whitekingsquare = e1;
function highlight(piece){ //מקבל כלי ומסמן אותו וקובע לאיזה ריבועים הוא יכול לזוז בעזרת הפונקציה CanMoveTo
    Allowed.forEach(tile => {
        if (tile.children[tile.children.length - 1].classList.contains('dot')){
            tile.children[tile.children.length - 1].remove()
        }
        tile.classList.remove("canmoveto");
        tile.onmousedown = null;
    });
    Allowed = [];
    moves = [];
    onlymoves = [];
    tile = piece.parentElement
    if (tile.classList[0] == "black") {
        tile.className = "black-h";
        if (highlighted.className == "black-h"){
            highlighted.className = "black"
        }
        else if (highlighted.className == "white-h"){
            highlighted.className = "white"
        }
        highlighted = tile;
        if (turn == "black" && piece.id.startsWith("b") || piece.id.startsWith("w") && turn == "white"){
            if (piece.id.includes("rook")){
                for (let i = parseInt(tile.id.charAt(1)) + 1; i<=8; i++){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1; i>=1; i--){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) + 1; i<=104; i++){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) -1; i>=97; i--){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
            }
            else if (piece.id.includes("bishop")){
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i<=8 && j<=104; i++, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i>=1 && j>=97; i--, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i<=8 && j>=97; i++, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i>=1 && j<=104; i--, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
            }
            else if (piece.id.includes("knight")){
                let letter = tile.id.charCodeAt(0);
                let num = parseInt(tile.id.charAt(1));
                moves = [
                    document.getElementById(String.fromCharCode(letter + 1) + (num + 2)),
                    document.getElementById(String.fromCharCode(letter - 1) + (num + 2)),
                    document.getElementById(String.fromCharCode(letter + 2) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter - 2) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter + 2) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter - 2) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter - 1) + (num - 2)),
                    document.getElementById(String.fromCharCode(letter + 1) + (num - 2))
                ];
                onlymoves = [];
                moves.forEach(move => {
                    if (!(move == null)){
                        onlymoves.push(move)
                    }
                });
                onlymoves.forEach(square => {
                    if (CheckIfAllowed(square, piece) != "stop"){
                        CanMoveTo(square, piece);
                    }
                });
            }
            else if (piece.id.includes("queen")){
                for (let i = parseInt(tile.id.charAt(1)) + 1; i<=8; i++){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1; i>=1; i--){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) + 1; i<=104; i++){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) -1; i>=97; i--){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i<=8 && j<=104; i++, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);

                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i>=1 && j>=97; i--, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i<=8 && j>=97; i++, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i>=1 && j<=104; i--, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
            }
            else if (piece.id.includes("king")){
                if (turn == "white" && !whitekingmoved){
                    if (!whitekingsidemoved){
                        if (!(f1.children[f1.children.length-1].nodeName == "IMG") && !(g1.children[g1.children.length-1].nodeName == "IMG") && !whiteoncheck){
                            if (IsPossible(piece, f1) && IsPossible(piece, g1)){
                                CanMoveTo(g1, wking);
                            }
                        }
                    }
                    if (!whitequeensidemoved){
                        if (!(d1.children[d1.children.length-1].nodeName == "IMG") && !(c1.children[c1.children.length-1].nodeName == "IMG") && !(b1.children[b1.children.length-1].nodeName == "IMG") && !whiteoncheck){
                            if (IsPossible(piece, c1) && IsPossible(piece, d1)){
                                CanMoveTo(c1, wking);
                            }
                        }
                    }
                }
                let letter = tile.id.charCodeAt(0);
                let num = parseInt(tile.id.charAt(1));
                moves = [
                    document.getElementById(String.fromCharCode(letter + 1) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter - 1) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter - 1) + num),
                    document.getElementById(String.fromCharCode(letter - 1) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter + 1) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter + 1) + num)
                ];
                onlymoves = [];
                moves.forEach(move => {
                    if (!(move == null)){
                        onlymoves.push(move)
                    }
                });
                onlymoves.forEach(square => {
                    if (CheckIfAllowed(square, piece) != "stop"){
                        CanMoveTo(square, piece);
                    }
                });
            }
            else{
                let letter = tile.id.charCodeAt(0);
                let num = parseInt(tile.id.charAt(1));
                if (piece.id.startsWith("w")){
                    let move = document.getElementById(String.fromCharCode(letter) + (num + 1));
                    if (num == 2){
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                            if (CheckIfAllowed(document.getElementById(String.fromCharCode(letter) + (num + 2)), piece) != "stop"){
                                CanMoveTo(document.getElementById(String.fromCharCode(letter) + (num + 2)), piece);
                            }
                        }
                    }
                    else{
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                        }
                    }
                    let leftdiag = document.getElementById(String.fromCharCode(letter - 1) + (num + 1));
                    let rightdiag = document.getElementById(String.fromCharCode(letter + 1) + (num + 1));
                    if (leftdiag){
                        if (leftdiag.children[leftdiag.children.length - 1]){
                            if (leftdiag.children[leftdiag.children.length - 1].nodeName == "IMG"){
                                if (leftdiag.children[leftdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    CanMoveTo(leftdiag, piece);
                                }
                            }
                        }
                    }
                    if (rightdiag){
                        if (rightdiag.children[rightdiag.children.length - 1]){
                            if (rightdiag.children[rightdiag.children.length - 1].nodeName == "IMG"){
                                if (rightdiag.children[rightdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    CanMoveTo(rightdiag, piece);
                                }
                            }
                        }
                    }
                    let enpassantright = document.getElementById(String.fromCharCode(letter + 1) + num);
                    let enpassantleft = document.getElementById(String.fromCharCode(letter - 1) + num);
                    if (enpassantright){
                        if (enpassantright.children[enpassantright.children.length - 1]){
                            if (enpassantright.children[enpassantright.children.length - 1].nodeName == "IMG"){
                                if (enpassantright.children[enpassantright.children.length - 1].id.includes("b-pawn")){
                                    if (num == 5 && enpassantright.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter + 1) + (num + 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                    if (enpassantleft){
                        if (enpassantleft.children[enpassantleft.children.length - 1]){
                            if (enpassantleft.children[enpassantleft.children.length - 1].nodeName == "IMG"){
                                if (enpassantleft.children[enpassantleft.children.length - 1].id.includes("b-pawn")){
                                    if (num == 5 && enpassantleft.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter - 1) + (num + 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                }
                else{
                    let move = document.getElementById(String.fromCharCode(letter) + (num - 1));
                    if (num == 7){
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                            if (CheckIfAllowed(document.getElementById(String.fromCharCode(letter) + (num - 2)), piece) != "stop"){
                                CanMoveTo(document.getElementById(String.fromCharCode(letter) + (num - 2)), piece);
                            }
                        }
                    }
                    else{
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                        }
                    }
                    let leftdiag = document.getElementById(String.fromCharCode(letter - 1) + (num - 1));
                    let rightdiag = document.getElementById(String.fromCharCode(letter + 1) + (num - 1));
                    if (leftdiag){
                        if (leftdiag.children[leftdiag.children.length - 1]){
                            if (leftdiag.children[leftdiag.children.length - 1].nodeName == "IMG"){
                                if (leftdiag.children[leftdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    CanMoveTo(leftdiag, piece);
                                }
                            }
                        }
                    }
                    if (rightdiag){
                        if (rightdiag.children[rightdiag.children.length - 1]){
                            if (rightdiag.children[rightdiag.children.length - 1].nodeName == "IMG"){
                                if (rightdiag.children[rightdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    CanMoveTo(rightdiag, piece);
                                }
                            }
                        }
                    }
                    let enpassantright = document.getElementById(String.fromCharCode(letter + 1) + num);
                    let enpassantleft = document.getElementById(String.fromCharCode(letter - 1) + num);
                    if (enpassantright){
                        if (enpassantright.children[enpassantright.children.length - 1]){
                            if (enpassantright.children[enpassantright.children.length - 1].nodeName == "IMG"){
                                if (enpassantright.children[enpassantright.children.length - 1].id.includes("w-pawn")){
                                    if (num == 4 && enpassantright.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter + 1) + (num - 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                    if (enpassantleft){
                        if (enpassantleft.children[enpassantleft.children.length - 1]){
                            if (enpassantleft.children[enpassantleft.children.length - 1].nodeName == "IMG"){
                                if (enpassantleft.children[enpassantleft.children.length - 1].id.includes("w-pawn")){
                                    if (num == 4 && enpassantleft.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter - 1) + (num - 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else if (tile.classList[0] == "black-h"){
        tile.className = "black";
        highlighted = document.getElementById("n");
    }
    else if (tile.classList[0] == "white") {
        tile.className = "white-h";
        if (highlighted.className == "black-h"){
            highlighted.className = "black"
        }
        else if (highlighted.className == "white-h"){
            highlighted.className = "white"
        }
        highlighted = tile;
        if (turn == "black" && piece.id.startsWith("b") || piece.id.startsWith("w") && turn == "white"){
            if (piece.id.includes("rook")){
                for (let i = parseInt(tile.id.charAt(1)) + 1; i<=8; i++){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1; i>=1; i--){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) + 1; i<=104; i++){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) -1; i>=97; i--){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
            }
            else if (piece.id.includes("bishop")){
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i<=8 && j<=104; i++, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);

                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i>=1 && j>=97; i--, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i<=8 && j>=97; i++, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i>=1 && j<=104; i--, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
            }
            else if (piece.id.includes("knight")){
                let letter = tile.id.charCodeAt(0);
                let num = parseInt(tile.id.charAt(1));
                moves = [
                    document.getElementById(String.fromCharCode(letter + 1) + (num + 2)),
                    document.getElementById(String.fromCharCode(letter - 1) + (num + 2)),
                    document.getElementById(String.fromCharCode(letter + 2) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter - 2) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter + 2) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter - 2) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter - 1) + (num - 2)),
                    document.getElementById(String.fromCharCode(letter + 1) + (num - 2))
                ];
                onlymoves = [];
                moves.forEach(move => {
                    if (!(move == null)){
                        onlymoves.push(move)
                    }
                });
                onlymoves.forEach(square => {
                    if (CheckIfAllowed(square, piece) != "stop"){
                        CanMoveTo(square, piece);
                    }
                });
            }
            else if (piece.id.includes("queen")){
                for (let i = parseInt(tile.id.charAt(1)) + 1; i<=8; i++){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1; i>=1; i--){
                    let square = document.getElementById(tile.id.charAt(0) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) + 1; i<=104; i++){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = tile.id.charCodeAt(0) -1; i>=97; i--){
                    let square = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i<=8 && j<=104; i++, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);

                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i>=1 && j>=97; i--, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) + 1, j = parseInt(tile.id.charCodeAt(0)) - 1; i<=8 && j>=97; i++, j--){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
                for (let i = parseInt(tile.id.charAt(1)) - 1, j = parseInt(tile.id.charCodeAt(0)) + 1; i>=1 && j<=104; i--, j++){
                    let square = document.getElementById(String.fromCharCode(j) + i);
                    if (CheckIfAllowed(square, piece) == "stop"){
                        break;
                    }
                    else if (CheckIfAllowed(square, piece) == "stopafter"){
                        CanMoveTo(square, piece);
                        break;
                    }
                    else{
                        CanMoveTo(square, piece);
                    }
                }
            }
            else if (piece.id.includes("king")){
                if (turn == "black" && !blackkingmoved){
                    if (!blackkingsidemoved){
                        if (!(f8.children[f8.children.length-1]) && !(g8.children[g8.children.length-1]) && !blackoncheck){
                            if (IsPossible(piece, f8) && IsPossible(piece, g8)){
                                CanMoveTo(g8, bking);
                            }
                        }
                    }
                    if (!blackqueensidemoved){
                        if (!(d8.children[d8.children.length-1]) && !(c8.children[c8.children.length-1]) && !(b8.children[b8.children.length-1]) && !whiteoncheck){
                            if (IsPossible(piece, c8) && IsPossible(piece, d8)){
                                CanMoveTo(c8, bking);
                            }
                        }
                    }
                }
                let letter = tile.id.charCodeAt(0);
                let num = parseInt(tile.id.charAt(1));
                moves = [
                    document.getElementById(String.fromCharCode(letter + 1) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter - 1) + (num + 1)),
                    document.getElementById(String.fromCharCode(letter - 1) + num),
                    document.getElementById(String.fromCharCode(letter - 1) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter + 1) + (num - 1)),
                    document.getElementById(String.fromCharCode(letter + 1) + num)
                ];
                onlymoves = [];
                moves.forEach(move => {
                    if (!(move == null)){
                        onlymoves.push(move)
                    }
                });
                onlymoves.forEach(square => {
                    if (CheckIfAllowed(square, piece) != "stop"){
                        CanMoveTo(square, piece);
                    }
                });
            }
            else{
                let letter = tile.id.charCodeAt(0);
                let num = parseInt(tile.id.charAt(1));
                if (piece.id.startsWith("w")){
                    let move = document.getElementById(String.fromCharCode(letter) + (num + 1));
                    if (num == 2){
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                            if (CheckIfAllowed(document.getElementById(String.fromCharCode(letter) + (num + 2)), piece) != "stop"){
                                CanMoveTo(document.getElementById(String.fromCharCode(letter) + (num + 2)), piece);
                            }
                        }
                    }
                    else{
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                        }
                    }
                    let leftdiag = document.getElementById(String.fromCharCode(letter - 1) + (num + 1));
                    let rightdiag = document.getElementById(String.fromCharCode(letter + 1) + (num + 1));
                    if (leftdiag){
                        if (leftdiag.children[leftdiag.children.length - 1]){
                            if (leftdiag.children[leftdiag.children.length - 1].nodeName == "IMG"){
                                if (leftdiag.children[leftdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    CanMoveTo(leftdiag, piece);
                                }
                            }
                        }
                    }
                    if (rightdiag){
                        if (rightdiag.children[rightdiag.children.length - 1]){
                            if (rightdiag.children[rightdiag.children.length - 1].nodeName == "IMG"){
                                if (rightdiag.children[rightdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    CanMoveTo(rightdiag, piece);
                                }
                            }
                        }
                    }
                    let enpassantright = document.getElementById(String.fromCharCode(letter + 1) + num);
                    let enpassantleft = document.getElementById(String.fromCharCode(letter - 1) + num);
                    if (enpassantright){
                        if (enpassantright.children[enpassantright.children.length - 1]){
                            if (enpassantright.children[enpassantright.children.length - 1].nodeName == "IMG"){
                                if (enpassantright.children[enpassantright.children.length - 1].id.includes("b-pawn")){
                                    if (num == 5 && enpassantright.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter + 1) + (num + 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                    if (enpassantleft){
                        if (enpassantleft.children[enpassantleft.children.length - 1]){
                            if (enpassantleft.children[enpassantleft.children.length - 1].nodeName == "IMG"){
                                if (enpassantleft.children[enpassantleft.children.length - 1].id.includes("b-pawn")){
                                    if (num == 5 && enpassantleft.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter - 1) + (num + 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                }
                else{
                    let move = document.getElementById(String.fromCharCode(letter) + (num - 1));
                    if (num == 7){
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                            if (CheckIfAllowed(document.getElementById(String.fromCharCode(letter) + (num - 2)), piece) != "stop"){
                                CanMoveTo(document.getElementById(String.fromCharCode(letter) + (num - 2)), piece);
                            }
                        }
                    }
                    else{
                        if (CheckIfAllowed(move, piece) != "stop" && CheckIfAllowed(move, piece) != "stopafter"){
                            CanMoveTo(move, piece);
                        }
                    }
                    let leftdiag = document.getElementById(String.fromCharCode(letter - 1) + (num - 1));
                    let rightdiag = document.getElementById(String.fromCharCode(letter + 1) + (num - 1));
                    if (leftdiag){
                        if (leftdiag.children[leftdiag.children.length - 1]){
                            if (leftdiag.children[leftdiag.children.length - 1].nodeName == "IMG"){
                                if (leftdiag.children[leftdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    if (CheckIfAllowed(leftdiag, piece)){
                                        CanMoveTo(leftdiag, piece);
                                    }
                                }
                            }
                        }
                    }
                    if (rightdiag){
                        if (rightdiag.children[rightdiag.children.length - 1]){
                            if (rightdiag.children[rightdiag.children.length - 1].nodeName == "IMG"){
                                if (rightdiag.children[rightdiag.children.length - 1].id.charAt(0) != piece.id.charAt(0)){
                                    if (CheckIfAllowed(rightdiag, piece)){
                                        CanMoveTo(rightdiag, piece);
                                    }
                                }
                            }
                        }
                    }
                    let enpassantright = document.getElementById(String.fromCharCode(letter + 1) + num);
                    let enpassantleft = document.getElementById(String.fromCharCode(letter - 1) + num);
                    if (enpassantright){
                        if (enpassantright.children[enpassantright.children.length - 1]){
                            if (enpassantright.children[enpassantright.children.length - 1].nodeName == "IMG"){
                                if (enpassantright.children[enpassantright.children.length - 1].id.includes("w-pawn")){
                                    if (num == 4 && enpassantright.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter + 1) + (num - 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                    if (enpassantleft){
                        if (enpassantleft.children[enpassantleft.children.length - 1]){
                            if (enpassantleft.children[enpassantleft.children.length - 1].nodeName == "IMG"){
                                if (enpassantleft.children[enpassantleft.children.length - 1].id.includes("w-pawn")){
                                    if (num == 4 && enpassantleft.className.includes("lastmove")){
                                        CanMoveTo(document.getElementById(String.fromCharCode(letter - 1) + (num - 1)),piece);
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    else if (tile.classList[0] == "white-h"){
        tile.className = "white";
        highlighted = document.getElementById("n");
    }
}
function CheckIfAllowed(square, piece){ //מקבל כלי וריבוע שהכלי רוצה לזוז אליו ומחזיר אם המקום פנוי / תפוס ועל ידי איזה צבע
    if (piece.id.includes("w-pawn")){
        if (parseInt(piece.parentElement.id.charAt(1)) == 2){
            if (parseInt(square.id.charAt(1)) == 4){
                if (square.children[square.children.length - 1]){
                    if (square.children[square.children.length - 1].nodeName == "IMG"){
                        return "stop";
                    }
                }
            }
        }
    }
    if (piece.id.includes("b-pawn")){
        if (parseInt(piece.parentElement.id.charAt(1)) == 7){
            if (parseInt(square.id.charAt(1)) == 5){
                if (square.children[square.children.length - 1]){
                    if (square.children[square.children.length - 1].nodeName == "IMG"){
                        return "stop";
                    }
                }
            }
        }
    }
    if (square.children[square.children.length - 1]){
        if (square.children[square.children.length - 1].nodeName == "IMG"){
            if (piece.id.startsWith("b")){
                if (square.children[square.children.length - 1].id.startsWith("w")){
                    return "stopafter";
                }
            }
            else{
                if (square.children[square.children.length - 1].id.startsWith("b")){
                    return "stopafter";
                }
            }
            return "stop";
        }
    }
}
function CanMoveTo(tile, piece){//מקבל כלי וריבוע מסמן את הריבועים שהכלי יכול לזוז אליהם ומוסיף אותם למערך
    if (IsPossible(tile,piece)){
        Allowed.push(tile);
        if (tile.children[tile.children.length - 1]){
            if (tile.children[tile.children.length - 1].nodeName == "IMG"){
                tile.classList.add("piecemove")
            }
            else{
                let dot = document.createElement("div");
                dot.className = "dot";
                tile.appendChild(dot);
            }
        }
        else{
            let dot = document.createElement("div");
            dot.className = "dot";
            tile.appendChild(dot);
        }
        tile.classList.add("canmoveto")
        tile.onmousedown = function(){Move(tile,piece)};
    }
}
tiles.forEach(tile => {
    tile.onmouseup = () => Move(tile, highlighted.children[highlighted.children.length - 1])
});
function Move(tile, piece){ //מקבל כלי וריבוע שהכלי רוצה לזוז אליו בודק אם במקום שהכלי רוצה לזוז אליו נמצא כלי בצבע השני או שהוא פנוי
    if (tile.children[tile.children.length - 1]){
        if (!(tile.children[tile.children.length - 1].nodeName == "IMG")){
            AccMove(tile,piece);
        }
        if (Allowed.includes(tile)){
            Capture(tile, piece);
        }
    }
    else{
        AccMove(tile,piece);
    }
}
var blackoncheck = false;
var whiteoncheck = false;
var blackdeduct;
var whitededuct;
function AccMove(tile, piece){ //מקבל כלי וריבוע ומבצע את התזוזה של הכלי לריבוע
    if (Allowed.includes(tile)){
        tile.onmousedown = null;
        piece.parentElement.onmousedown = function(){reset()}
        movedto = tile;
        if (checking){
            checking.classList.remove("checking");
        }
        checkfrom = "";
        if (piece == wrook1){whitequeensidemoved = true;}
        if (piece == wrook2){whitekingsidemoved = true;}
        if (piece == brook1){whitequeensidemoved = true;}
        if (piece == brook2){whitekingsidemoved = true;}
        if (turn == "white"){
            if (piece.id.includes("king")){
                whitekingmoved = true;
                if (piece.parentElement == e1 && tile == g1){
                    f1.appendChild(wrook2);
                }
                else if (piece.parentElement == e1 && tile == c1){
                    d1.appendChild(wrook1);
                }
            }
            if (piece.id.includes("pawn")){
                let letter = piece.parentElement.id.charCodeAt(0);
                let num = parseInt(piece.parentElement.id.charAt(1));
                if (parseInt(piece.parentElement.id.charAt(1)) == (parseInt(tile.id.charAt(1)) - 1) && piece.parentElement.id.charCodeAt(0) == (tile.id.charCodeAt(0) - 1)){
                    let enchildren = document.getElementById(String.fromCharCode(letter + 1) + num).children;
                    for (let i = 0; i<enchildren.length;i++){
                        if (enchildren[i].nodeName == "IMG"){
                            if (piece.parentElement.id.charAt(1) == '5'){
                                if (enchildren[i].id.startsWith("b")){
                                    enchildren[i].remove();
                                }
                            }
                        }
                    }
                }
                else if (parseInt(piece.parentElement.id.charAt(1)) == (parseInt(tile.id.charAt(1)) - 1) && piece.parentElement.id.charCodeAt(0) == (tile.id.charCodeAt(0) + 1)){
                    let enchildren = document.getElementById(String.fromCharCode(letter - 1) + num).children;
                    for (let i = 0; i<enchildren.length;i++){
                        if (enchildren[i].nodeName == "IMG"){
                            if (piece.parentElement.id.charAt(1) == '5'){
                                if (enchildren[i].id.startsWith("b")){
                                    enchildren[i].remove();
                                }
                            }
                        }
                    }
                }
            }
        }
        else{
            if (piece.id.includes("king")){
                blackkingmoved = true;
                if (piece.parentElement == e8 && tile == g8){
                    f8.appendChild(brook2);
                }
                else if (piece.parentElement == e8 && tile == c8){
                    d8.appendChild(brook1);
                }
            }
            if (piece.id.includes("pawn")){
                let letter = piece.parentElement.id.charCodeAt(0);
                let num = parseInt(piece.parentElement.id.charAt(1));
                if (parseInt(piece.parentElement.id.charAt(1)) == (parseInt(tile.id.charAt(1)) + 1) && piece.parentElement.id.charCodeAt(0) == (tile.id.charCodeAt(0) - 1)){
                    let enchildren = document.getElementById(String.fromCharCode(letter + 1) + num).children;
                    for (let i = 0; i<enchildren.length;i++){
                        if (enchildren[i].nodeName == "IMG"){
                            if (piece.parentElement.id.charAt(1) == '4'){
                                if (enchildren[i].id.startsWith("w")){
                                    enchildren[i].remove();
                                }
                            }
                        }
                    }
                }
                else if (parseInt(piece.parentElement.id.charAt(1)) == (parseInt(tile.id.charAt(1)) + 1) && piece.parentElement.id.charCodeAt(0) == (tile.id.charCodeAt(0) + 1)){
                    let enchildren = document.getElementById(String.fromCharCode(letter - 1) + num).children;
                    for (let i = 0; i<enchildren.length;i++){
                        if (enchildren[i].nodeName == "IMG"){
                            if (piece.parentElement.id.charAt(1) == '4'){
                                if (enchildren[i].id.startsWith("w")){
                                    enchildren[i].remove();
                                }
                            }
                        }
                    }
                }
            }
        }
        tile.appendChild(piece);
        if (turn == "white"){

            moves = [];
            onlymoves = [];
            if (highlighted.className == "black-h"){
                highlighted.className = "black";
            }
            else if (highlighted.className == "white-h"){
                highlighted.className = "white";
            }
            highlighted = document.getElementById("n");
            Allowed.forEach(tiled => {
                if (tiled.children[tiled.children.length - 1].classList.contains('dot')){
                    tiled.children[tiled.children.length - 1].remove()
                }
                else if (tiled.children[tiled.children.length - 2]){
                    if (tiled.children[tiled.children.length - 2].classList.contains('dot')){
                        tiled.children[tiled.children.length - 2].remove()
                    }
                }
                tiled.classList.remove("canmoveto");
                if (tiled != movedto){
                    if (tiled.children[tiled.children.length - 1]){
                        if (tiled.children[tiled.children.length - 1]){
                            if (tiled != movedto){
                                if (tiled.children[tiled.children.length - 1]){
                                    if (tiled.children[tiled.children.length - 1].nodeName != "IMG"){
                                        tiled.onmousedown = function(){reset()}
                                    }
                                }
                                else{
                                    tiled.onmousedown = function(){reset()}
                                }
                            }
                        }
                    }
                }
            });
            Allowed = [];
            whitepieces.forEach(piece => {
                piece.onmousedown = "";
            });
            if (piece.id.includes("pawn") && tile.id.charAt(1) == '8'){
                tile.appendChild(whiteselection);
                function wait(){
                    if (!selected){
                      setTimeout(wait,100);
                    }
                    else {
                        selected = false
                        whitetimer.classList.remove("running");
                        blacktimer.classList.add("running");
                        blackdeduct = setInterval(deductblack, 1000);
                        clearInterval(whitededuct);
                        whitetime.innerHTML = Math.floor(parseInt(whitetime.innerHTML.split(":")[0]) + ((parseInt(whitetime.innerHTML.split(":")[1]) + plus) / 60)) + ":" + ((parseInt(whitetime.innerHTML.split(":")[1]) + plus) % 60)
                        if (whitetime.innerHTML.split(":")[1].length == 1){
                            whitetime.innerHTML = whitetime.innerHTML.split(":")[0] + ":" + "0" + whitetime.innerHTML.split(":")[1];
                        }
                        whitekingsquare = wking.parentElement;
                        turn = "black";
                        blackpieces.forEach(piece => {
                            piece.onmousedown = function(){highlight(this)};
                        });
                        checking = null;
                        IsBlackChecked();
                        blackoncheck = Boolean(checking);
                        if (checking){
                            checking.classList.add("checking");
                        }
                        whiteoncheck = false;
                        if (BlackCheckmated()){
                            if (blackoncheck){
                                blackkingsquare.classList.add("mated");
                                clearInterval(blackdeduct);
                                blacktimer.classList.remove("running");
                                start.innerHTML = "Click To Play Again";
                                start.onclick = function(){SelectTime()};
                                forwho.innerHTML = "Checkmate For White";
                                forwho.style.color = "white";
                                forwho.style['-webkit-text-stroke'] = "3px black";
                                GameOver()
                            }
                            else{
                                clearInterval(blackdeduct);
                                blacktimer.classList.remove("running");
                                start.innerHTML = "Click To Play Again";
                                start.onclick = function(){SelectTime()};
                                forwho.innerHTML = "Stalemate";
                                forwho.style.color = "white";
                                forwho.style['-webkit-text-stroke'] = "3px black";
                                GameOver()
                            }
                        }
                    }
                }
                wait()
            }
            else{
                whitetimer.classList.remove("running");
                blacktimer.classList.add("running");
                blackdeduct = setInterval(deductblack, 1000);
                clearInterval(whitededuct);
                whitetime.innerHTML = Math.floor(parseInt(whitetime.innerHTML.split(":")[0]) + ((parseInt(whitetime.innerHTML.split(":")[1]) + plus) / 60)) + ":" + ((parseInt(whitetime.innerHTML.split(":")[1]) + plus) % 60)
                if (whitetime.innerHTML.split(":")[1].length == 1){
                    whitetime.innerHTML = whitetime.innerHTML.split(":")[0] + ":" + "0" + whitetime.innerHTML.split(":")[1];
                }
                whitekingsquare = wking.parentElement;
                turn = "black";
                blackpieces.forEach(piece => {
                    piece.onmousedown = function(){highlight(this)};
                });
                checking = null;
                IsBlackChecked();
                blackoncheck = Boolean(checking);
                if (checking){
                    checking.classList.add("checking");
                }
                whiteoncheck = false;
                if (BlackCheckmated()){
                    if (blackoncheck){
                        blackkingsquare.classList.add("mated");
                        clearInterval(blackdeduct);
                        blacktimer.classList.remove("running");
                        start.innerHTML = "Click To Play Again";
                        start.onclick = function(){SelectTime()};
                        forwho.innerHTML = "Checkmate For White";
                        forwho.style.color = "white";
                        forwho.style['-webkit-text-stroke'] = "3px black";
                        GameOver()
                    }
                    else{
                        clearInterval(blackdeduct);
                        blacktimer.classList.remove("running");
                        start.innerHTML = "Click To Play Again";
                        start.onclick = function(){SelectTime()};
                        forwho.innerHTML = "Stalemate";
                        forwho.style.color = "white";
                        forwho.style['-webkit-text-stroke'] = "3px black";
                        GameOver()
                    }
                }
            }
        }
        else{
            moves = [];
            onlymoves = [];
            if (highlighted.className == "black-h"){
                highlighted.className = "black";
            }
            else if (highlighted.className == "white-h"){
                highlighted.className = "white";
            }
            highlighted = document.getElementById("n");
            Allowed.forEach(tiled => {
                if (tiled.children[tiled.children.length - 1].classList.contains('dot')){
                    tiled.children[tiled.children.length - 1].remove()
                }
                else if (tiled.children[tiled.children.length - 2]){
                    if (tiled.children[tiled.children.length - 2].classList.contains('dot')){
                        tiled.children[tiled.children.length - 2].remove()
                    }
                }
                tiled.classList.remove("canmoveto");
                if (tiled != movedto){
                    if (tiled.children[tiled.children.length - 1]){
                        if (tiled.children[tiled.children.length - 1].nodeName != "IMG"){
                            tiled.onmousedown = function(){reset()}
                        }
                    }
                    else{
                        tiled.onmousedown = function(){reset()}
                    }
                }
            });
            Allowed = [];
            whitetimer.classList.add("running");
            blacktimer.classList.remove("running");
            whitededuct = setInterval(deductwhite, 1000);
            clearInterval(blackdeduct);
            blacktime.innerHTML = Math.floor(parseInt(blacktime.innerHTML.split(":")[0]) + ((parseInt(blacktime.innerHTML.split(":")[1]) + plus) / 60)) + ":" + ((parseInt(blacktime.innerHTML.split(":")[1]) + plus) % 60)
            if (blacktime.innerHTML.split(":")[1].length == 1){
                blacktime.innerHTML = blacktime.innerHTML.split(":")[0] + ":" + "0" + blacktime.innerHTML.split(":")[1];
            }
            blackkingsquare = bking.parentElement;
            turn = "white";
            blackpieces.forEach(piece => {
                piece.onmousedown = "";
            });
            if (piece.id.includes("pawn") && tile.id.charAt(1) == '1'){
                tile.appendChild(blackselection);
                function wait(){
                    if (!selected){
                      setTimeout(wait,100);
                    }
                    else {
                        selected = false
                        whitepieces.forEach(piece => {
                            piece.onmousedown = function(){highlight(this)};
                        });
                        checking = null;
                        IsWhiteChecked();
                        whiteoncheck = Boolean(checking);
                        if (checking){
                            checking.classList.add("checking");
                        }
                        blackoncheck = false;
                        if (WhiteCheckmated()){
                            if (whiteoncheck){
                                whitekingsquare.classList.add("mated");
                                clearInterval(whitededuct);
                                whitetimer.classList.remove("running");
                                start.innerHTML = "Click To Play Again";
                                start.onclick = function(){SelectTime()};
                                forwho.innerHTML = "Checkmate For Black";
                                forwho.style.color = "black";
                                forwho.style['-webkit-text-stroke'] = "3px white";
                                GameOver()
                            }
                            else{
                                clearInterval(whitededuct);
                                whitetimer.classList.remove("running");
                                start.innerHTML = "Click To Play Again";
                                start.onclick = function(){SelectTime()};
                                forwho.innerHTML = "Stalemate";
                                forwho.style.color = "black";
                                forwho.style['-webkit-text-stroke'] = "3px white";
                                GameOver()
                            }
                        }
                    }
                }
                wait()
            }
            else{
                whitepieces.forEach(piece => {
                    piece.onmousedown = function(){highlight(this)};
                });
                checking = null;
                IsWhiteChecked();
                whiteoncheck = Boolean(checking);
                if (checking){
                    checking.classList.add("checking");
                }
                blackoncheck = false;
                if (WhiteCheckmated()){
                    if (whiteoncheck){
                        whitekingsquare.classList.add("mated");
                        clearInterval(whitededuct);
                        whitetimer.classList.remove("running");
                        start.innerHTML = "Click To Play Again";
                        start.onclick = function(){SelectTime()};
                        forwho.innerHTML = "Checkmate For Black";
                        forwho.style.color = "black";
                        forwho.style['-webkit-text-stroke'] = "3px white";
                        GameOver()
                    }
                    else{
                        clearInterval(whitededuct);
                        whitetimer.classList.remove("running");
                        start.innerHTML = "Click To Play Again";
                        start.onclick = function(){SelectTime()};
                        forwho.innerHTML = "Stalemate";
                        forwho.style.color = "black";
                        forwho.style['-webkit-text-stroke'] = "3px white";
                        GameOver()
                    }
                }
            }
        }
        movesound.play()
        tiles.forEach(square => {
            square.classList.remove("lastmove");
        });
        tile.classList.add("lastmove");
    }
}
var movedto = document.getElementById('n');
function deductwhite(){ //מתחיל את השעון של לבן ועוצר את של שחור
    if (whitetime.innerHTML.split(":")[1] != "00"){
        whitetime.innerHTML = whitetime.innerHTML.split(":")[0] + ":" + (parseInt(whitetime.innerHTML.split(":")[1]) - 1);
    }
    else{
        if (whitetime.innerHTML.split(":")[0] == "0"){
            forwho.innerHTML = "Checkmate For Black";
            start.innerHTML = "Click To Play Again";
            reason.innerHTML = "On Time";
            forwho.style.color = "black";
            reason.style.color = "black";
            forwho.style['-webkit-text-stroke'] = "3px white";
            reason.style['-webkit-text-stroke'] = "3px white";
            GameOver()
        }
        else{
            whitetime.innerHTML = (parseInt(whitetime.innerHTML = whitetime.innerHTML.split(":")[0]) - 1) + ":" + "59";
        }
    }
    if (whitetime.innerHTML.split(":")[1].length == 1){
        whitetime.innerHTML = whitetime.innerHTML.split(":")[0] + ":" + "0" + whitetime.innerHTML.split(":")[1];
    }
}
function deductblack(){//מתחיל את השעון של שחור ועוצר את של לבן
    if (blacktime.innerHTML.split(":")[1] != "00"){
        blacktime.innerHTML = blacktime.innerHTML.split(":")[0] + ":" + (parseInt(blacktime.innerHTML.split(":")[1]) - 1);
    }
    else{
        if (blacktime.innerHTML.split(":")[0] == "0"){
            forwho.innerHTML = "Checkmate For White";
            reason.innerHTML = "On Time";
            start.innerHTML = "Click To Play Again";
            forwho.style.color = "white";
            reason.style.color = "white";
            forwho.style['-webkit-text-stroke'] = "3px black";
            reason.style['-webkit-text-stroke'] = "3px black";
            GameOver()
        }
        else{
            blacktime.innerHTML = (parseInt(blacktime.innerHTML = blacktime.innerHTML.split(":")[0]) - 1) + ":" + "59";
        }
    }
    if (blacktime.innerHTML.split(":")[1].length == 1){
        blacktime.innerHTML = blacktime.innerHTML.split(":")[0] + ":" + "0" + blacktime.innerHTML.split(":")[1];
    }
}
function Capture(tile, piece){//מקבל כלי וריבוע תפוס על ידי כלי מהצבע השני ומבצע את האכילה
    for (let i = 0; i<pieces.length; i++){
        if (pieces[i] == tile.children[tile.children.length - 1]){
            pieces.splice(i, 1);
        }
    }
    for (let i = 0; i<whitepieces.length; i++){
        if (whitepieces[i] == tile.children[tile.children.length - 1]){
            whitepieces.splice(i, 1);
        }
    }
    for (let i = 0; i<blackpieces.length; i++){
        if (blackpieces[i] == tile.children[tile.children.length - 1]){
            blackpieces.splice(i, 1);
        }
    }
    for (let i = 0; i<tile.children.length;i++){
        let child = tile.children[i] ;
        if (child.nodeName == "IMG"){
            child.remove()
        }
    };
    AccMove(tile,piece);
    capturesound.play()
}
var knightattacks = [];
var fornow = true;
var kingattacks = [];
function IsPossible(tile,piece){//מקבל כלי וריבוע ומחזיר אם המהלך אפשרי
    kingattacks = [];
    if (tile.children[tile.children.length - 1]){
        if (tile.children[tile.children.length - 1].nodeName == "IMG"){
            if (piece.id.charAt(0) == tile.children[tile.children.length - 1].id.charAt(0)){
                return false;
            }
        }
    }
    knightattacks = [];
    fornow = true;
    if (!(piece.id.includes("king"))){
        if (turn == "black"){
            loop:
                for (let i = parseInt(blackkingsquare.id.charAt(1)) + 1; i<=8; i++){
                    if (document.getElementById(blackkingsquare.id.charAt(0) + i) == piece.parentElement){
                        if (!(CheckUp(piece)) && tile.id.charAt(0) != piece.parentElement.id.charAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(blackkingsquare.id.charAt(0) + i).children.length; j++){
                            if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(blackkingsquare.id.charAt(1)) - 1; i>=1; i--){
                    if (document.getElementById(blackkingsquare.id.charAt(0) + i) == piece.parentElement){
                        if (!CheckDown(piece) && tile.id.charAt(0) != piece.parentElement.id.charAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(blackkingsquare.id.charAt(0) + i).children.length; j++){
                            if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(blackkingsquare.id.charCodeAt(0)) + 1; i<=104; i++){
                    if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))) == piece.parentElement){
                        if (!CheckRight(piece) && tile.id.charAt(1) != piece.parentElement.id.charAt(1)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length; j++){
                            if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(blackkingsquare.id.charCodeAt(0)) - 1; i>=97; i--){
                    if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))) == piece.parentElement){
                        if (!CheckLeft(piece) && tile.id.charAt(1) != piece.parentElement.id.charAt(1)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length; j++){
                            if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(blackkingsquare.id.charCodeAt(0)) + 1, j = parseInt(blackkingsquare.id.charAt(1)) + 1; i<=104, j<=8; i++, j++){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckUpRight(piece) && parseInt(piece.parentElement.id.charAt(1)) - parseInt(tile.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(blackkingsquare.id.charCodeAt(0)) - 1, j = parseInt(blackkingsquare.id.charAt(1)) + 1; i>=97, j<=8; i--, j++){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckUpLeft(piece) && parseInt(tile.id.charAt(1)) - parseInt(piece.parentElement.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(blackkingsquare.id.charCodeAt(0)) + 1, j = parseInt(blackkingsquare.id.charAt(1)) - 1; i<=104, j>=1; i++, j--){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckDownRight(piece) && parseInt(tile.id.charAt(1)) - parseInt(piece.parentElement.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(blackkingsquare.id.charCodeAt(0)) - 1, j = parseInt(blackkingsquare.id.charAt(1)) - 1; i>=97, j>=1; i--, j--){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckDownLeft(piece) && parseInt(piece.parentElement.id.charAt(1)) - parseInt(tile.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
        }
        else{
            loop:
                for (let i = parseInt(whitekingsquare.id.charAt(1)) + 1; i<=8; i++){
                    if (document.getElementById(whitekingsquare.id.charAt(0) + i) == piece.parentElement){
                        if (!(CheckUp(piece)) && tile.id.charAt(0) != piece.parentElement.id.charAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(blackkingsquare.id.charAt(0) + i).children.length; j++){
                            if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(whitekingsquare.id.charAt(1)) - 1; i>=1; i--){
                    if (document.getElementById(whitekingsquare.id.charAt(0) + i) == piece.parentElement){
                        if (!CheckDown(piece) && tile.id.charAt(0) != piece.parentElement.id.charAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(blackkingsquare.id.charAt(0) + i).children.length; j++){
                            if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(whitekingsquare.id.charCodeAt(0)) + 1; i<=104; i++){
                    if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))) == piece.parentElement){
                        if (!CheckRight(piece) && tile.id.charAt(1) != piece.parentElement.id.charAt(1)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length; j++){
                            if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(whitekingsquare.id.charCodeAt(0)) - 1; i>=97; i--){
                    if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))) == piece.parentElement){
                        if (!CheckLeft(piece) && tile.id.charAt(1) != piece.parentElement.id.charAt(1)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        for (let j = 0; j<document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length; j++){
                            if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[j].nodeName == "IMG"){
                                break loop;
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(whitekingsquare.id.charCodeAt(0)) + 1, j = parseInt(whitekingsquare.id.charAt(1)) + 1; i<=104, j<=8; i++, j++){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckUpRight(piece) && parseInt(piece.parentElement.id.charAt(1)) - parseInt(tile.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(whitekingsquare.id.charCodeAt(0)) - 1, j = parseInt(whitekingsquare.id.charAt(1)) + 1; i>=97, j<=8; i--, j++){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckUpLeft(piece) && parseInt(tile.id.charAt(1)) - parseInt(piece.parentElement.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(whitekingsquare.id.charCodeAt(0)) + 1, j = parseInt(whitekingsquare.id.charAt(1)) - 1; i<=104, j>=1; i++, j--){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckDownRight(piece) && parseInt(tile.id.charAt(1)) - parseInt(piece.parentElement.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
            loop:
                for (let i = parseInt(whitekingsquare.id.charCodeAt(0)) - 1, j = parseInt(whitekingsquare.id.charAt(1)) - 1; i>=97, j>=1; i--, j--){
                    if (document.getElementById(String.fromCharCode(i) + j) == piece.parentElement){
                        if (!CheckDownLeft(piece) && parseInt(piece.parentElement.id.charAt(1)) - parseInt(tile.id.charAt(1)) != piece.parentElement.id.charCodeAt(0) - tile.id.charCodeAt(0)){
                            fornow = false;
                        }
                        break;
                    }
                    else{
                        if (document.getElementById(String.fromCharCode(i) + j)){
                            for (let h = 0; h<document.getElementById(String.fromCharCode(i) + j).children.length; h++){
                                if (document.getElementById(String.fromCharCode(i) + j).children[h].nodeName == "IMG"){
                                    break loop;
                                }
                            }
                        }
                    }
                }
        }
    }
    else{
        let letter = tile.id.charCodeAt(0);
        let num = parseInt(tile.id.charAt(1));
        let checktile
        if (turn == "black"){
            for (let i = num + 1; i<=8; i++){
                checktile = document.getElementById(String.fromCharCode(letter) + i);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-rook") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            return false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = num - 1; i>=1; i--){
                checktile = document.getElementById(String.fromCharCode(letter) + i);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-rook") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter + 1; i<=104; i++){
                checktile = document.getElementById(String.fromCharCode(i) + num);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-rook") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter - 1; i>=97; i--){
                checktile = document.getElementById(String.fromCharCode(i) + num);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-rook") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter + 1, j = num + 1; i<=104 && j<=8; i++, j++){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            fornow = false;  
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter + 1, j = num - 1; i<=104 && j>=1; i++, j--){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter - 1, j = num + 1; i>=97 && j<=8; i--, j++){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter - 1, j = num - 1; i>=97 && j>=1; i--, j--){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("w-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 1))){
                checktile = document.getElementById(String.fromCharCode(letter - 1) + (num - 1));
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-pawn")){
                            fornow = false;
                        }
                    }
                }
            }
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 1))){
                checktile = document.getElementById(String.fromCharCode(letter + 1) + (num - 1));
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-pawn")){
                            fornow = false;
                        }
                    }
                }
            }
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num + 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 2) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num - 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num - 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num + 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 2) + (num + 1)))}
            knightattacks.forEach(checktile => {
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-knight")){
                            fornow = false;
                        }
                    }
                }
            });
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num + 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num))){kingattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num))){kingattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num - 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter) + (num - 1)))}
            kingattacks.forEach(checktile => {
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            fornow = false;
                        }
                    }
                }
            });
        }
        else{
            for (let i = num + 1; i<=8; i++){
                checktile = document.getElementById(String.fromCharCode(letter) + i);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-rook") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = num - 1; i>=1; i--){
                checktile = document.getElementById(String.fromCharCode(letter) + i);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-rook") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter + 1; i<=104; i++){
                checktile = document.getElementById(String.fromCharCode(i) + num);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-rook") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter - 1; i>=97; i--){
                checktile = document.getElementById(String.fromCharCode(i) + num);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-rook") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter + 1, j = num + 1; i<=104 && j<=8; i++, j++){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;  
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter + 1, j = num - 1; i<=104 && j>=1; i++, j--){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter - 1, j = num + 1; i>=97 && j<=8; i--, j++){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            for (let i = letter - 1, j = num - 1; i>=97 && j>=1; i--, j--){
                checktile = document.getElementById(String.fromCharCode(i) + j);
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-bishop") || checktile.children[checktile.children.length - 1].id.startsWith("b-queen")){
                            fornow = false;
                        }
                        else if (checktile.children[checktile.children.length - 1].id.startsWith("w-king")){
                            continue;
                        }
                        else{
                            break;
                        }
                    }
                }
            }
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 1))){
                checktile = document.getElementById(String.fromCharCode(letter - 1) + (num + 1));
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-pawn")){
                            fornow = false;
                        }
                    }
                }
            }
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 1))){
                checktile = document.getElementById(String.fromCharCode(letter + 1) + (num + 1));
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-pawn")){
                            fornow = false;
                        }
                    }
                }
            }
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num + 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 2) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num - 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 2))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num - 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num + 1))){knightattacks.push(document.getElementById(String.fromCharCode(letter + 2) + (num + 1)))}
            knightattacks.forEach(checktile => {
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-knight")){
                            fornow = false;
                        }
                    }
                }
            });
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num + 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num))){kingattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num))){kingattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num + 1))){kingattacks.push(document.getElementById(String.fromCharCode(letter) + (num + 1)))}
            kingattacks.forEach(checktile => {
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b-king")){
                            fornow = false;
                        }
                    }
                }
            });
        }
    }
    var ok = true
    if (whiteoncheck && !piece.id.includes("king")){
        ok = false;
        if (checkfrom.split(" ").length == 2){
            if (checkfrom.split(" ")[0] == "right"){
                for (let i = whitekingsquare.id.charCodeAt(0) + 1; i<=checking.id.charCodeAt(0); i++){
                    let checktile = document.getElementById(String.fromCharCode(i) + parseInt(checking.id.charAt(1)));
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "left"){
                for (let i = whitekingsquare.id.charCodeAt(0) - 1; i>=checking.id.charCodeAt(0); i--){
                    let checktile = document.getElementById(String.fromCharCode(i) + parseInt(checking.id.charAt(1)));
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "up"){
                for (let i = parseInt(whitekingsquare.id.charAt(1)) + 1; i<=parseInt(checking.id.charAt(1)); i++){
                    let checktile = document.getElementById(checking.id.charAt(0) + i);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "down"){
                for (let i = parseInt(whitekingsquare.id.charAt(1)) - 1; i>=parseInt(checking.id.charAt(1)); i--){
                    let checktile = document.getElementById(checking.id.charAt(0) + i);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "upright"){
                for (let i = whitekingsquare.id.charCodeAt(0) + 1, j = parseInt(whitekingsquare.id.charAt(1)) + 1; i<=checking.id.charCodeAt(0) && j<=parseInt(checking.id.charAt(1)); i++, j++){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "upleft"){
                for (let i = whitekingsquare.id.charCodeAt(0) - 1, j = parseInt(whitekingsquare.id.charAt(1)) + 1; i>=checking.id.charCodeAt(0) && j<=parseInt(checking.id.charAt(1)); i--, j++){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "downright"){
                for (let i = whitekingsquare.id.charCodeAt(0) + 1, j = parseInt(whitekingsquare.id.charAt(1)) - 1; i<=checking.id.charCodeAt(0) && j>=parseInt(checking.id.charAt(1)); i++, j--){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "downleft"){
                for (let i = whitekingsquare.id.charCodeAt(0) - 1, j = parseInt(whitekingsquare.id.charAt(1)) - 1; i>=checking.id.charCodeAt(0) && j>=parseInt(checking.id.charAt(1)); i--, j--){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else{
                if (tile == checking){
                    ok = true;
                }
            }
        }
    }
    if (blackoncheck && !piece.id.includes("king")){
        ok = false;
        if (checkfrom.split(" ").length == 2){
            if (checkfrom.split(" ")[0] == "right"){
                for (let i = blackkingsquare.id.charCodeAt(0) + 1; i<=checking.id.charCodeAt(0); i++){
                    let checktile = document.getElementById(String.fromCharCode(i) + parseInt(checking.id.charAt(1)));
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "left"){
                for (let i = blackkingsquare.id.charCodeAt(0) - 1; i>=checking.id.charCodeAt(0); i--){
                    let checktile = document.getElementById(String.fromCharCode(i) + parseInt(checking.id.charAt(1)));
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "up"){
                for (let i = parseInt(blackkingsquare.id.charAt(1)) + 1; i<=parseInt(checking.id.charAt(1)); i++){
                    let checktile = document.getElementById(checking.id.charAt(0) + i);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "down"){
                for (let i = parseInt(blackkingsquare.id.charAt(1)) - 1; i>=parseInt(checking.id.charAt(1)); i--){
                    let checktile = document.getElementById(checking.id.charAt(0) + i);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "upright"){
                for (let i = blackkingsquare.id.charCodeAt(0) + 1, j = parseInt(blackkingsquare.id.charAt(1)) + 1; i<=checking.id.charCodeAt(0) && j<=parseInt(checking.id.charAt(1)); i++, j++){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "upleft"){
                for (let i = blackkingsquare.id.charCodeAt(0) - 1, j = parseInt(blackkingsquare.id.charAt(1)) + 1; i>=checking.id.charCodeAt(0) && j<=parseInt(checking.id.charAt(1)); i--, j++){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "downright"){
                for (let i = blackkingsquare.id.charCodeAt(0) + 1, j = parseInt(blackkingsquare.id.charAt(1)) - 1; i<=checking.id.charCodeAt(0) && j>=parseInt(checking.id.charAt(1)); i++, j--){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else if (checkfrom.split(" ")[0] == "downleft"){
                for (let i = blackkingsquare.id.charCodeAt(0) - 1, j = parseInt(blackkingsquare.id.charAt(1)) - 1; i>=checking.id.charCodeAt(0) && j>=parseInt(checking.id.charAt(1)); i--, j--){
                    let checktile = document.getElementById(String.fromCharCode(i) + j);
                    if (checktile == tile){
                        ok = true;
                    }
                }
            }
            else{
                if (tile == checking){
                    ok = true;
                }
            }
        }
    }
    return fornow && ok;
}   
function CheckUp(piece){ //מקבל כלי ומחזיר אם הכלי מוצמד מכיוון למעלה
    piecepos = piece.parentElement;
    piecelet = piecepos.id.charAt(0);
    if (piece.id.startsWith("b")){
        for (let i = parseInt(piecepos.id.charAt(1)) + 1; i<=8; i++){
            if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1]){
                if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("w-rook") || document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = parseInt(piecepos.id.charAt(1)) + 1; i<=8; i++){
            if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1]){
                if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("b-rook") || document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
function CheckDown(piece){//מקבל כלי ומחזיר אם הכלי מוצמד מכיוון למטה
    piecepos = piece.parentElement;
    piecelet = piecepos.id.charAt(0);
    if (piece.id.startsWith("b")){
        for (let i = parseInt(piecepos.id.charAt(1)) - 1; i>=1; i--){
            if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1]){
                if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("w-rook") || document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = parseInt(piecepos.id.charAt(1)) - 1; i>=1; i--){
            if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1]){
                if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("b-rook") || document.getElementById(piecelet + i).children[document.getElementById(piecelet + i).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
function CheckRight(piece){//מקבל כלי ומחזיר אם הכלי מוצמד מכיוון ימינה
    piecepos = piece.parentElement;
    piecenum = parseInt(piecepos.id.charAt(1));
    if (piece.id.startsWith("b")){
        for (let i = piecepos.id.charCodeAt(0) + 1; i<=104; i++){
            if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("w-rook") || document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = piecepos.id.charCodeAt(0) + 1; i<=104; i++){
            if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("b-rook") || document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
function CheckLeft(piece){//מקבל כלי ומחזיר אם הכלי מוצמד מכיוון שמאלה
    piecepos = piece.parentElement;
    piecenum = parseInt(piecepos.id.charAt(1));
    if (piece.id.startsWith("b")){
        for (let i = piecepos.id.charCodeAt(0) - 1; i>=97; i--){
            if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("w-rook") || document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = piecepos.id.charCodeAt(0) - 1; i>=97; i--){
            if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("b-rook") || document.getElementById(String.fromCharCode(i) + piecenum).children[document.getElementById(String.fromCharCode(i) + piecenum).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
function CheckUpRight(piece){//מקבל כלי ומחזיר אם הכלי מוצמד מכיוון אלכסון למעלה ימינה
    piecepos = piece.parentElement;
    if (piece.id.startsWith("b")){
        for (let i = piecepos.id.charCodeAt(0) + 1, j = parseInt(piecepos.id.charAt(1)) + 1; i<=104 && j<=8; i++, j++){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = piecepos.id.charCodeAt(0) + 1, j = parseInt(piecepos.id.charAt(1)) + 1; i<=104 && j<=8; i++, j++){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
function CheckUpLeft(piece){//מקבל כלי ומחזיר אם הכלי מוצמד מכיוון אלכסון למעלה שמאלה
    piecepos = piece.parentElement;
    if (piece.id.startsWith("b")){
        for (let i = piecepos.id.charCodeAt(0) - 1, j = parseInt(piecepos.id.charAt(1)) + 1; i>=97 && j<=8; i--, j++){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = piecepos.id.charCodeAt(0) - 1, j = parseInt(piecepos.id.charAt(1)) + 1; i>=97 && j<=8; i--, j++){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
function CheckDownLeft(piece){//מקבל כלי ומחזיר אם הכלי מוצמד מכיוון אלכסון למטה שמאלה
    piecepos = piece.parentElement;
    if (piece.id.startsWith("b")){
        for (let i = piecepos.id.charCodeAt(0) - 1, j = parseInt(piecepos.id.charAt(1)) - 1; i>=97 && j>=1; i--, j--){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = piecepos.id.charCodeAt(0) - 1, j = parseInt(piecepos.id.charAt(1)) - 1; i>=97 && j>=1; i--, j--){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
function CheckDownRight(piece){//מקבל כלי ומחזיר אם הכלי מוצמד מכיוון אלכסון למטה ימינה
    piecepos = piece.parentElement;
    if (piece.id.startsWith("b")){
        for (let i = piecepos.id.charCodeAt(0) + 1, j = parseInt(piecepos.id.charAt(1)) - 1; i<=104 && j>=1; i++, j--){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    else{
        for (let i = piecepos.id.charCodeAt(0) + 1, j = parseInt(piece.id.charAt(1) - 1); i<=104 && j>=1; i++, j--){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                        return false;
                    }
                    else{
                        break;
                    }
                }
            }
        }
    }
    return true;
}
var checkknightattacks = [];
function IsWhiteChecked(){//משנה את המשתנים checkfrom וchecking לפי הצורך
    checkfrom = ""
    checkknightattacks = [];
    for (let i = parseInt(whitekingsquare.id.charAt(1)) + 1; i<=8; i++){
        if (document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1]){
            if (document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("b-rook") || document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(whitekingsquare.id.charAt(0) + i);
                    checkfrom += "up ";
                }
                else{
                    break;
                }
            }
        }
    }
    for (let i = parseInt(whitekingsquare.id.charAt(1)) - 1; i>=1; i--){
        if (document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1]){
            if (document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("b-rook") || document.getElementById(whitekingsquare.id.charAt(0) + i).children[document.getElementById(whitekingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(whitekingsquare.id.charAt(0) + i);
                    checkfrom += "down ";
                }
                else{
                    break;
                }
            }
        }
    }
    for (let i = whitekingsquare.id.charCodeAt(0) - 1; i>=97; i--){
        if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1].id.startsWith("b-rook") || document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1)));
                    checkfrom += "left ";
                }
                else{
                    break;
                }
            }
        }
    }
    for (let i = whitekingsquare.id.charCodeAt(0) + 1; i<=104; i++){
        if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1].id.startsWith("b-rook") || document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1))).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + parseInt(whitekingsquare.id.charAt(1)));
                    checkfrom += "right ";
                }
                else{
                    break;
                }
            }
        }
    }
    for (let i = whitekingsquare.id.charCodeAt(0) + 1, j = parseInt(whitekingsquare.id.charAt(1)) + 1; i<=104 && j<=8; i++, j++){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "upright ";
                }
                else{
                    break;
                }
            }
        }
    }
    for (let i = whitekingsquare.id.charCodeAt(0) + 1, j = parseInt(whitekingsquare.id.charAt(1)) - 1; i<=104 && j>=1; i++, j--){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "downright ";
                }
                else{
                    break;
                }
            }
        }
    }
    for (let i = whitekingsquare.id.charCodeAt(0) - 1, j = parseInt(whitekingsquare.id.charAt(1)) + 1; i>=97 && j<=8; i--, j++){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "upleft ";
                }
                else{
                    break;
                }
            }
        }
    }
    for (let i = whitekingsquare.id.charCodeAt(0) - 1, j = parseInt(whitekingsquare.id.charAt(1)) - 1; i>=97 && j>=1; i--, j--){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("b-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "downleft ";
                }
                else{
                    break;
                }
            }
        }
    }
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 2))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 2)).setAttribute("place", "knightupright")}
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 2))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 2)).setAttribute("place", "knightupleft")}
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 2) + (parseInt(whitekingsquare.id.charAt(1)) + 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 2) + (parseInt(whitekingsquare.id.charAt(1)) + 1))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 2) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).setAttribute("place", "knightleftup")}
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 2) + (parseInt(whitekingsquare.id.charAt(1)) - 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 2) + (parseInt(whitekingsquare.id.charAt(1)) - 1))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 2) + (parseInt(whitekingsquare.id.charAt(1)) - 1)).setAttribute("place", "knightleftdown")}
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) - 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) - 2))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) - 2)).setAttribute("place", "knightdownleft")}
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) - 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) - 2))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) - 2)).setAttribute("place", "knightdownright")}
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 2) + (parseInt(whitekingsquare.id.charAt(1)) + 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 2) + (parseInt(whitekingsquare.id.charAt(1)) + 1))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 2) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).setAttribute("place", "knightrightup")}
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 2) + (parseInt(whitekingsquare.id.charAt(1)) - 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 2) + (parseInt(whitekingsquare.id.charAt(1)) - 1))); document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 2) + (parseInt(whitekingsquare.id.charAt(1)) - 1)).setAttribute("place", "knightrightdown")}
    for (let i = 0; i<checkknightattacks.length; i++){
        let attack = checkknightattacks[i];
        if (attack.children[attack.children.length - 1]){
            if (attack.children[attack.children.length - 1].nodeName == "IMG"){
                if (attack.children[attack.children.length - 1].id.startsWith("b-knight")){
                    checking = attack.children[attack.children.length - 1];
                    checkfrom += attack.getAttribute("place") + " ";
                }
            }
        }
        attack.removeAttribute("place");
    }
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1))){
        if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children[document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children.length - 1]){
                if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children[document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children.length - 1].nodeName == "IMG"){
                    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children[document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children.length - 1].id.startsWith("b-pawn")){
                        checking = document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) + 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1));
                        checkfrom += "pawnright ";
                    }
                }
            }
        }
    if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1))){
        if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children[document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children.length - 1]){
            if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children[document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children[document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1)).children.length - 1].id.startsWith("b-pawn")){
                    checking = document.getElementById(String.fromCharCode(whitekingsquare.id.charCodeAt(0) - 1) + (parseInt(whitekingsquare.id.charAt(1)) + 1));
                    checkfrom += "pawnleft ";
                }
            }
        }
    }
}
var checking = null;
var checkfrom = "";
function IsBlackChecked(){//משנה את המשתנים checkfrom וchecking לפי הצורך
    checkfrom = "";
    checkknightattacks = [];
    for (let i = parseInt(blackkingsquare.id.charAt(1)) + 1; i<=8; i++){
        if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1]){
            if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("w-rook") || document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(blackkingsquare.id.charAt(0) + i);
                    checkfrom += "up ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    for (let i = parseInt(blackkingsquare.id.charAt(1)) - 1; i>=1; i--){
        if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1]){
            if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("w-rook") || document.getElementById(blackkingsquare.id.charAt(0) + i).children[document.getElementById(blackkingsquare.id.charAt(0) + i).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(blackkingsquare.id.charAt(0) + i);
                    checkfrom += "down ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    for (let i = blackkingsquare.id.charCodeAt(0) - 1; i>=97; i--){
        if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1].id.startsWith("w-rook") || document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1)));
                    checkfrom += "left ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    for (let i = blackkingsquare.id.charCodeAt(0) + 1; i<=104; i++){
        if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1].id.startsWith("w-rook") || document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children[document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1))).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + parseInt(blackkingsquare.id.charAt(1)));
                    checkfrom += "right ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    for (let i = blackkingsquare.id.charCodeAt(0) + 1, j = parseInt(blackkingsquare.id.charAt(1)) + 1; i<=104 && j<=8; i++, j++){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "upright ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    for (let i = blackkingsquare.id.charCodeAt(0) + 1, j = parseInt(blackkingsquare.id.charAt(1)) - 1; i<=104 && j>=1; i++, j--){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "downright ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    for (let i = blackkingsquare.id.charCodeAt(0) - 1, j = parseInt(blackkingsquare.id.charAt(1)) + 1; i>=97 && j<=8; i--, j++){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "upleft ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    for (let i = blackkingsquare.id.charCodeAt(0) - 1, j = parseInt(blackkingsquare.id.charAt(1)) - 1; i>=97 && j>=1; i--, j--){
        if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1]){
            if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-bishop") || document.getElementById(String.fromCharCode(i) + j).children[document.getElementById(String.fromCharCode(i) + j).children.length - 1].id.startsWith("w-queen")){
                    checking = document.getElementById(String.fromCharCode(i) + j);
                    checkfrom += "downleft ";
                }
                else{
                    console.log("breaked");
                    break;
                }
            }
        }
    }
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) + 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) + 2))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) + 2)).setAttribute("place", "knightupright")}
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) + 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) + 2))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) + 2)).setAttribute("place", "knightupleft")}
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 2) + (parseInt(blackkingsquare.id.charAt(1)) + 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 2) + (parseInt(blackkingsquare.id.charAt(1)) + 1))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 2) + (parseInt(blackkingsquare.id.charAt(1)) + 1)).setAttribute("place", "knightleftup")}
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 2) + (parseInt(blackkingsquare.id.charAt(1)) - 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 2) + (parseInt(blackkingsquare.id.charAt(1)) - 1))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 2) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).setAttribute("place", "knightleftdown")}
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 2))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 2)).setAttribute("place", "knightdownleft")}
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 2))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 2))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 2)).setAttribute("place", "knightdownright")}
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 2) + (parseInt(blackkingsquare.id.charAt(1)) + 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 2) + (parseInt(blackkingsquare.id.charAt(1)) + 1))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 2) + (parseInt(blackkingsquare.id.charAt(1)) + 1)).setAttribute("place", "knightrightup")}
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 2) + (parseInt(blackkingsquare.id.charAt(1)) - 1))){checkknightattacks.push(document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 2) + (parseInt(blackkingsquare.id.charAt(1)) - 1))); document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 2) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).setAttribute("place", "knightrightdown")}
    for (let i = 0; i<checkknightattacks.length; i++){
        let attack = checkknightattacks[i];
        if (attack.children[attack.children.length - 1]){
            if (attack.children[attack.children.length - 1].nodeName == "IMG"){
                if (attack.children[attack.children.length - 1].id.startsWith("w-knight")){
                    checking = attack.children[attack.children.length - 1];
                    checkfrom += attack.getAttribute("place") + " ";
                }
            }
        }
        attack.removeAttribute("place");
    }
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1))){
        if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children[document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children.length - 1]){
            if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children[document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children[document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children.length - 1].id.startsWith("w-pawn")){
                    checking = document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) + 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1));
                    checkfrom += "pawnright "
                }
            }
        }
    }
    if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1))){
        if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children[document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children.length - 1]){
            if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children[document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children.length - 1].nodeName == "IMG"){
                if (document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children[document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1)).children.length - 1].id.startsWith("w-pawn")){
                    checking = document.getElementById(String.fromCharCode(blackkingsquare.id.charCodeAt(0) - 1) + (parseInt(blackkingsquare.id.charAt(1)) - 1));
                    checkfrom += "pawnleft "
                }
            }
        }
    }
}
var blackmoves = [];
var whitemoves = [];
function BlackCheckmated(){//מחזיר אם לשחור אין יתר מהלכים
    for (let i = 0; i<blackpieces.length; i++){
        let piece = blackpieces[i];
        let tile = piece.parentElement;
        if (piece.id.includes("rook")){
            for(let i = parseInt(tile.id.charAt(1)) + 1; i<=8; i++){
                let checktile = document.getElementById(tile.id.charAt(0) + i);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = parseInt(tile.id.charAt(1)) - 1; i>=1; i--){
                let checktile = document.getElementById(tile.id.charAt(0) + i);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) + 1; i<=104; i++){
                let checktile = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) - 1; i>=97; i--){
                let checktile = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
        }
        else if (piece.id.includes("bishop")){
            for(let i = tile.id.charCodeAt(0) + 1, j = parseInt(tile.id.charAt(1)) + 1; i<=104 && j<=8; i++, j++){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) + 1, j = parseInt(tile.id.charAt(1)) - 1; i<=104 && j>=1; i++, j--){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) - 1, j = parseInt(tile.id.charAt(1)) + 1; i>=97 && j<=8; i--, j++){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) - 1, j = parseInt(tile.id.charAt(1)) - 1; i>=97 && j>=8; i--, j--){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
        }
        else if (piece.id.includes("knight")){
            let kmoves = [];
            let letter = tile.id.charCodeAt(0);
            let num = parseInt(tile.id.charAt(1));
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 2))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 2))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 2) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 2))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 2))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 2) + (num + 1)))}
            for(let i = 0; i<kmoves.length; i++){
                let checktile = kmoves[i];
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
            }
        }
        else if (piece.id.includes("king")){
            let kmoves = [];
            let letter = tile.id.charCodeAt(0);
            let num = parseInt(tile.id.charAt(1));
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + num)){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num)))}
            for(let i = 0; i<kmoves.length; i++){
                let checktile = kmoves[i];
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
            }
        }
        else if (piece.id.includes("pawn")){
            let checktile = document.getElementById(tile.id.charAt(0) + (parseInt(tile.id.charAt(1)) - 1));
            if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                if (IsPossible(checktile, piece)){
                    return false
                }
            }
            checktile = document.getElementById(String.fromCharCode(tile.id.charCodeAt(0) + 1) + (parseInt(tile.id.charAt(1)) - 1));
            if (checktile){
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w")){
                            if (IsPossible(checktile, piece)){
                                return false
                            }
                        }
                    }
                }
            }
            checktile = document.getElementById(String.fromCharCode(tile.id.charCodeAt(0) - 1) + (parseInt(tile.id.charAt(1)) - 1));
            if (checktile){
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("w")){
                            if (IsPossible(checktile, piece)){
                                return false
                            }
                        }
                    }
                }
            }
        }
    }
    return true;
}
function WhiteCheckmated(){//מחזיר אם ללבן אין יותר מהלכים
    for (let i = 0; i<whitepieces.length; i++){
        let piece = whitepieces[i];
        let tile = piece.parentElement;
        if (piece.id.includes("rook")){
            for(let i = parseInt(tile.id.charAt(1)) + 1; i<=8; i++){
                let checktile = document.getElementById(tile.id.charAt(0) + i);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = parseInt(tile.id.charAt(1)) - 1; i>=1; i--){
                let checktile = document.getElementById(tile.id.charAt(0) + i);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) + 1; i<=104; i++){
                let checktile = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) - 1; i>=97; i--){
                let checktile = document.getElementById(String.fromCharCode(i) + tile.id.charAt(1));
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
        }
        else if (piece.id.includes("bishop")){
            for(let i = tile.id.charCodeAt(0) + 1, j = parseInt(tile.id.charAt(1)) + 1; i<=104 && j<=8; i++, j++){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) + 1, j = parseInt(tile.id.charAt(1)) - 1; i<=104 && j>=1; i++, j--){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) - 1, j = parseInt(tile.id.charAt(1)) + 1; i>=97 && j<=8; i--, j++){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
            for(let i = tile.id.charCodeAt(0) - 1, j = parseInt(tile.id.charAt(1)) - 1; i>=97 && j>=8; i--, j--){
                let checktile = document.getElementById(String.fromCharCode(i) + j);
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
                else{
                    break;
                }
            }
        }
        else if (piece.id.includes("knight")){
            let kmoves = [];
            let letter = tile.id.charCodeAt(0);
            let num = parseInt(tile.id.charAt(1));
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 2))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 2))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 2)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 2) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 2) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 2))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 2))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 2)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 2) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 2) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 2) + (num + 1)))}
            for(let i = 0; i<kmoves.length; i++){
                let checktile = kmoves[i];
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
            }
        }
        else if (piece.id.includes("king")){
            let kmoves = [];
            let letter = tile.id.charCodeAt(0);
            let num = parseInt(tile.id.charAt(1));
            if (document.getElementById(String.fromCharCode(letter + 1) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num + 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num + 1)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + num)){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num)))}
            if (document.getElementById(String.fromCharCode(letter - 1) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter - 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num - 1))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num - 1)))}
            if (document.getElementById(String.fromCharCode(letter + 1) + (num))){kmoves.push(document.getElementById(String.fromCharCode(letter + 1) + (num)))}
            for(let i = 0; i<kmoves.length; i++){
                let checktile = kmoves[i];
                if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                    if (IsPossible(checktile, piece)){
                        return false
                    }
                }
            }
        }
        else if (piece.id.includes("pawn")){
            let checktile = document.getElementById(tile.id.charAt(0) + (parseInt(tile.id.charAt(1)) + 1));
            if (!CheckIfAllowed(checktile, piece) || CheckIfAllowed(checktile, piece) == "stopafter"){
                if (IsPossible(checktile, piece)){
                    return false
                }
            }
            checktile = document.getElementById(String.fromCharCode(tile.id.charCodeAt(0) + 1) + (parseInt(tile.id.charAt(1)) + 1));
            if (checktile){
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b")){
                            if (IsPossible(checktile, piece)){
                                return false
                            }
                        }
                    }
                }
            }
            checktile = document.getElementById(String.fromCharCode(tile.id.charCodeAt(0) - 1) + (parseInt(tile.id.charAt(1)) + 1));
            if (checktile){
                if (checktile.children[checktile.children.length - 1]){
                    if (checktile.children[checktile.children.length - 1].nodeName == "IMG"){
                        if (checktile.children[checktile.children.length - 1].id.startsWith("b")){
                            if (IsPossible(checktile, piece)){
                                return false
                            }
                        }
                    }
                }
            }
        }
    }
    return true;
}
function reset(){//מאפס את כל המשבצות
    Allowed.forEach(tile => {
        if (tile.children[tile.children.length - 1].classList.contains('dot')){
            tile.children[tile.children.length - 1].remove()
        }
        tile.classList.remove("canmoveto");
    });
    Allowed = [];
    moves = [];
    onlymoves = [];
    if (highlighted.className == "black-h"){
        highlighted.className = "black"
    }
    else if (highlighted.className == "white-h"){
        highlighted.className = "white"
    }
    highlighted = document.getElementById("n");
}
function GameOver(){//דואג ששום דבר לא יהיה לחיץ אחרי ניצחון
    everything.appendChild(mate)
    tiles.forEach(tile => {
        tile.onmousedown = "";
        tile.onmouseup = "";
    });
    pieces.forEach(piece => {
        piece.onmousedown = "";
        piece.style.cursor = "default";
    });
}
function Start(){//מסדר את המשחק למשחק חדש ומתחיל אותו
    startsound.play()
    timediv.remove();
    a1.appendChild(wrook1);
    b1.appendChild(wknight1);
    c1.appendChild(wbishop1);
    d1.appendChild(wqueen);
    e1.appendChild(wking);
    f1.appendChild(wbishop2);
    g1.appendChild(wknight2);
    h1.appendChild(wrook2);
    a2.appendChild(wpawn1);
    b2.appendChild(wpawn2);
    c2.appendChild(wpawn3);
    d2.appendChild(wpawn4);
    e2.appendChild(wpawn5);
    f2.appendChild(wpawn6);
    g2.appendChild(wpawn7);
    h2.appendChild(wpawn8);
    a8.appendChild(brook1);
    b8.appendChild(bknight1);
    c8.appendChild(bbishop1);
    d8.appendChild(bqueen);
    e8.appendChild(bking);
    f8.appendChild(bbishop2);
    g8.appendChild(bknight2);
    h8.appendChild(brook2);
    a7.appendChild(bpawn1);
    b7.appendChild(bpawn2);
    c7.appendChild(bpawn3);
    d7.appendChild(bpawn4);
    e7.appendChild(bpawn5);
    f7.appendChild(bpawn6);
    g7.appendChild(bpawn7);
    h7.appendChild(bpawn8);
    if (checking){
        checking.classList.remove("checking");
    }
    whitepieces = [
        wpawn1, wpawn2, wpawn3, wpawn4, wpawn5, wpawn6, wpawn7, wpawn8,
        wrook1, wknight1, wbishop1, wqueen, wking, wbishop2, wknight2, wrook2
    ]
    blackpieces = [
        bpawn1, bpawn2, bpawn3, bpawn4, bpawn5, bpawn6, bpawn7, bpawn8,
        brook1, bknight1, bbishop1, bqueen, bking, bbishop2, bknight2, brook2
    ]
    pieces = [
        bpawn1, bpawn2, bpawn3, bpawn4, bpawn5, bpawn6, bpawn7, bpawn8,
        brook1, bknight1, bbishop1, bqueen, bking, bbishop2, bknight2, brook2,
        wpawn1, wpawn2, wpawn3, wpawn4, wpawn5, wpawn6, wpawn7, wpawn8,
        wrook1, wknight1, wbishop1, wqueen, wking, wbishop2, wknight2, wrook2
    ]
    whitekingsquare.classList.remove("mated");
    blackkingsquare.classList.remove("mated");
    blackkingsquare = e8;
    whitekingsquare = e1;
    checking = null;
    whitededuct = setInterval(deductwhite, 1000);
    whitetimer.classList.add("running");
    pieceontile = false;
    blackoncheck = false;
    whiteoncheck = false;
    checkfrom = "";
    whitekingmoved = false;
    blackkingmoved = false;
    whitekingsidemoved = false;
    whitequeensidemoved = false;
    blackkingsidemoved = false;
    blackqueensidemoved = false;
    tiles.forEach(tile => {
        pieceontile = false;
        pieces.forEach(piece => {
            if (piece.parentElement == tile){
                pieceontile = true;
                piece.style.cursor = "pointer"
            }
        });
        if (!pieceontile){
            tile.onmousedown = function(){reset()}
        }
    });
    blackpieces.forEach(piece => {
        piece.onmousedown = "";
    });
    whitepieces.forEach(piece => {
    piece.onmousedown = function(){highlight(this)};
    });
    blackkingsquare = e8;
    whitekingsquare = e1;
    mate.remove();
    turn = "white";
}
function SelectTime(){//מראה את האופציה לבחור זמן על המסך
    clearInterval(whitededuct);
    clearInterval(blackdeduct);
    forwho.innerHTML = "";
    reason.innerHTML = "";
    start.innerHTML = "Choose Time";
    whitetimer.remove()
    document.getElementById("timers").appendChild(timediv);
    document.getElementById("timers").appendChild(whitetimer);
}
function SetTime(minutes, seconds, Numplus){//מבצע את קביעת הזמנים לשעונים
    if (!isNaN(minutes.value) && !isNaN(seconds.value) && !isNaN(Numplus.value)){
        if (minutes.value && seconds.value && Numplus.value){
            whitetime.innerHTML = (parseInt(minutes.value) + Math.floor((parseInt(seconds.value) / 60))) + ":" + (parseInt(seconds.value) % 60);
            blacktime.innerHTML = (parseInt(minutes.value) + Math.floor((parseInt(seconds.value) / 60))) + ":" + (parseInt(seconds.value) % 60);
            plus = parseInt(Numplus.value);
        }
        else{
            if (timediv.children[timediv.children.length - 1] != tryagain){
                timediv.appendChild(tryagain);
            }
            return;
        }
        if (whitetime.innerHTML.split(":")[1].length == 1){
            whitetime.innerHTML = whitetime.innerHTML.split(":")[0] + ":" + "0" + whitetime.innerHTML.split(":")[1];
        }
        if (blacktime.innerHTML.split(":")[1].length == 1){
            blacktime.innerHTML = blacktime.innerHTML.split(":")[0] + ":" + "0" + blacktime.innerHTML.split(":")[1];
        }
        tryagain.remove();
        Start();
    }
    else{
        if (timediv.children[timediv.children.length - 1] != tryagain){
            timediv.appendChild(tryagain);
        }
    }
}
var mate = document.getElementById("mate");
var everything = document.getElementById("everything");
var whitekingmoved = false;
var blackkingmoved = false;
var whitekingsidemoved = false;
var whitequeensidemoved = false;
var blackkingsidemoved = false;
var blackqueensidemoved = false;
var plus;
var tryagain = document.getElementById("tryagain");
tryagain.remove();
var timediv = document.getElementById("time");
timediv.remove();
GameOver()
var movesound = document.getElementById("movesound");
var capturesound = document.getElementById("capturesound");
var startsound = document.getElementById("startsound");
var whiteselection = document.getElementById("selectionwhite");
whiteselection.remove()
var blackselection = document.getElementById("selectionblack");
blackselection.remove()
var selected = false;
var wqueens = 1;
var wrooks = 2;
var wbishops = 2;
var wknights = 2;
var bqueens = 1;
var brooks = 2;
var bbishops = 2;
var bknights = 2;
function choose(piece){//מקבל כלי שהוא חייל שהגיע לשורה האחרונה ונותן את האופציה להחליף אותו לכלי אחר
    if (piece.id.startsWith("white")){
        if (piece.id.includes("queen")){
            eval("var newwhitequeen" + (wqueens + 1) +" = document.createElement('IMG')");
            eval("newwhitequeen" + (wqueens + 1) +".setAttribute('src', 'chess pieces/w-queen.png')");
            eval("newwhitequeen" + (wqueens + 1) +".setAttribute('id', 'w-queen' + (wqueens + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newwhitequeen" + (wqueens + 1) +")");
            eval("whitepieces.push(newwhitequeen" + (wqueens + 1)  +")");
            eval("pieces.push(newwhitequeen" + (wqueens + 1)  +")");
            wqueens++;
            piece.parentElement.remove()
        }
        if (piece.id.includes("rook")){
            eval("var newwhiterook" + (wrooks + 1) +" = document.createElement('IMG')");
            eval("newwhiterook" + (wrooks + 1) +".setAttribute('src', 'chess pieces/w-rook.png')");
            eval("newwhiterook" + (wrooks + 1) +".setAttribute('id', 'w-rook' + (wrooks + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newwhiterook" + (wrooks + 1) +")");
            eval("whitepieces.push(newwhiterook" + (wrooks + 1)  +")");
            eval("pieces.push(newwhiterook" + (wrooks + 1)  +")");
            wrooks++;
            piece.parentElement.remove()
        }
        if (piece.id.includes("bishop")){
            eval("var newwhitebishop" + (wbishops + 1) +" = document.createElement('IMG')");
            eval("newwhitebishop" + (wbishops + 1) +".setAttribute('src', 'chess pieces/w-bishop.png')");
            eval("newwhitebishop" + (wbishops + 1) +".setAttribute('id', 'w-bishop' + (wbishops + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newwhitebishop" + (wbishops + 1) +")");
            eval("whitepieces.push(newwhitebishop" + (wbishops + 1)  +")");
            eval("pieces.push(newwhitebishop" + (wbishops + 1)  +")");
            wbishops++;
            piece.parentElement.remove()
        }
        if (piece.id.includes("knight")){
            eval("var newwhiteknight" + (wknights + 1) +" = document.createElement('IMG')");
            eval("newwhiteknight" + (wknights + 1) +".setAttribute('src', 'chess pieces/w-knight.png')");
            eval("newwhiteknight" + (wknights + 1) +".setAttribute('id', 'w-knight' + (wknights + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newwhiteknight" + (wknights + 1) +")");
            eval("whitepieces.push(newwhiteknight" + (wknights + 1)  +")");
            eval("pieces.push(newwhiteknight" + (wknights + 1)  +")");
            wknights++;
            piece.parentElement.remove()
        }
    }
    else{
        if (piece.id.includes("queen")){
            eval("var newblackqueen" + (bqueens + 1) +" = document.createElement('IMG')");
            eval("newblackqueen" + (bqueens + 1) +".setAttribute('src', 'chess pieces/b-queen.png')");
            eval("newblackqueen" + (bqueens + 1) +".setAttribute('id', 'b-queen' + (bqueens + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newblackqueen" + (bqueens + 1) +")");
            eval("blackpieces.push(newblackqueen" + (bqueens + 1)  +")");
            eval("pieces.push(newblackqueen" + (bqueens + 1)  +")");
            bqueens++;
            piece.parentElement.remove()
        }
        if (piece.id.includes("rook")){
            eval("var newblackrook" + (brooks + 1) +" = document.createElement('IMG')");
            eval("newblackrook" + (brooks + 1) +".setAttribute('src', 'chess pieces/b-rook.png')");
            eval("newblackrook" + (brooks + 1) +".setAttribute('id', 'b-rook' + (brooks + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newblackrook" + (brooks + 1) +")");
            eval("blackpieces.push(newblackrook" + (brooks + 1)  +")");
            eval("pieces.push(newblackrook" + (brooks + 1)  +")");
            brooks++;
            piece.parentElement.remove()
        }
        if (piece.id.includes("bishop")){
            eval("var newblackbishop" + (bbishops + 1) +" = document.createElement('IMG')");
            eval("newblackbishop" + (bbishops + 1) +".setAttribute('src', 'chess pieces/b-bishop.png')");
            eval("newblackbishop" + (bbishops + 1) +".setAttribute('id', 'b-bishop' + (bbishops + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newblackbishop" + (bbishops + 1) +")");
            eval("blackpieces.push(newblackbishop" + (bbishops + 1)  +")");
            eval("pieces.push(newblackbishop" + (bbishops + 1)  +")");
            bbishops++;
            piece.parentElement.remove()
        }
        if (piece.id.includes("knight")){
            eval("var newblackknight" + (bknights + 1) +" = document.createElement('IMG')");
            eval("newblackknight" + (bknights + 1) +".setAttribute('src', 'chess pieces/b-knight.png')");
            eval("newblackknight" + (bknights + 1) +".setAttribute('id', 'b-knight' + (bknights + 1))");
            for (let i = 0; i<piece.parentElement.parentElement.children.length; i++){
                if (piece.parentElement.parentElement.children[i].nodeName == "IMG"){
                    piece.parentElement.parentElement.children[i].remove()
                }
            }
            eval("piece.parentElement.parentElement.appendChild(newblackknight" + (bknights + 1) +")");
            eval("blackpieces.push(newblackknight" + (bknights + 1)  +")");
            eval("pieces.push(newblackknight" + (bknights + 1)  +")");
            bknights++;
            piece.parentElement.remove()
        }
    }
    selected = true;
}