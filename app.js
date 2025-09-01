const grid = document.querySelector('.grid');
const scoredisplay = document.querySelector('#score');
const blockwidth = 100
const blockheight = 20
const balldiameter = 20
const boardwidth = 560
const boardheight = 300
let xDirection = -2
let yDirection = 2

let timerId
let score = 0

const useStart = [230, 10]
let currentposition = useStart

const ballstart = [270, 40]
let ballcurrentposition = ballstart



class Block{
    constructor(xAxis, yAxis){
        this.bottomleft = [xAxis,yAxis]
        this.bottomright = [xAxis + blockwidth, yAxis]
        this.topright = [xAxis + blockwidth, yAxis + blockheight]
        this.topleft = [xAxis, yAxis + blockheight]
    }
}

//all blocks
const blocks = [
    new Block(10,270),
    new Block(120,270),
    new Block(230,270),
    new Block(340,270),
    new Block(450,270),
    new Block(10,240),
    new Block(120,240),
    new Block(230,240),
    new Block(340,240),
    new Block(450,240),
    new Block(10,210),
    new Block(120,210),
    new Block(230,210),
    new Block(340,210),
    new Block(450,210),
]

//draw blocks
function addblocks(){
    for (let i = 0; i < blocks.length; i++) {
        const block = document.createElement('div')
        block.classList.add('block')
        block.style.left = blocks[i].bottomleft[0] + 'px'
        block.style.bottom = blocks[i].bottomleft[1] + 'px'
        grid.appendChild(block)
    }
}

addblocks()


//user
const user = document.createElement('div')
user.classList.add('user')
grid.appendChild(user)
drawUser()


//add ball
const ball = document.createElement('div')
ball.classList.add('ball')
grid.appendChild(ball)
drawBall()



function drawUser(){
    user.style.left = currentposition[0] +'px'
    user.style.bottom = currentposition[1] + 'px'
}

function drawBall(){
    ball.style.left = ballcurrentposition[0] + 'px'
    ball.style.bottom = ballcurrentposition[1] + 'px'
}


//move user
function moveuser(e){
    switch(e.key){
        case 'ArrowLeft':
            if (currentposition[0] > 0) {
                currentposition[0] -= 10
                drawUser()
            }
            
            break
        case 'ArrowRight':
            if (currentposition[0] < (boardwidth - blockwidth)) {
                currentposition[0] += 10
                drawUser()
            }
            break
            
            
    }
}
document.addEventListener('keydown', moveuser)


//move ball
function moveball(){
    ballcurrentposition[0] += xDirection
    ballcurrentposition[1] += yDirection
    drawBall()
    checkforcollision()
}
timerId = setInterval(moveball, 30)

//check for collision
function checkforcollision(){
    for (let i = 0; i< blocks.length; i++) { 
        if (
            ballcurrentposition[0] > blocks[i].bottomleft[0]&&
            ballcurrentposition[0] < blocks[i].bottomright[0]&&
            (ballcurrentposition[1] + balldiameter)> blocks[i].bottomleft[1]&&
            ballcurrentposition[1] < blocks[i].topleft[1]
        ) {
            const allblocks = document.querySelectorAll('.block')
            allblocks[i].classList.remove('block')
            blocks.splice(i, 1)
            changedirection()
            score++
            scoredisplay.innerHTML = score
            if(blocks.length == 0){
                scoredisplay.innerHTML = 'You Win!'
                clearInterval(timerId)
                document.removeEventListener('keydown', moveuser)
            }
        }
    }
    //check for wall hits
    if (
        ballcurrentposition[0] >= (boardwidth - balldiameter)||
        ballcurrentposition[0] <=0 ||
        ballcurrentposition[1] >= (boardheight - balldiameter)
    ) {
        changedirection()
    }
    //check for user collision
    if (
        ballcurrentposition[0] > currentposition[0]&&
        ballcurrentposition[0] < currentposition[0] + blockwidth &&
        (ballcurrentposition[1] > currentposition[1] &&
         ballcurrentposition[1] < currentposition[1] + blockheight )
    ) {
       changedirection() 
    }

    //game over
    if (ballcurrentposition[1] <= 0) {
        clearInterval(timerId)
        scoredisplay.innerHTML = 'You Lose!'
        document.removeEventListener('keydown', moveuser)
    }
}

function changedirection() {
    if (xDirection === 2 && yDirection === 2) {
        yDirection = -2
        return
    }
        if (xDirection === 2 && yDirection === -2) {
        xDirection = -2
        return
    }
        if (xDirection === -2 && yDirection === -2) {
        yDirection = 2
        return
    }
        if (xDirection === -2 && yDirection === 2) {
        xDirection = 2
        return
    }
}