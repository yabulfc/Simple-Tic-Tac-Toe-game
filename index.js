// import View from '/view.js'



const menu = document.querySelector('.menu');
const menuItems = menu.querySelector('.items');
// menu.addEventListener("click",(event)=>{
// menuItems.classList.toggle("hidden");
// });

const Game = {
    // All our selected HTML elements
    $:{
    menu:document.querySelector('[data-id="menu"]'),
    menuItems:document.querySelector('[data-id="menu-items"]'),
    resetBtn:document.querySelector('[data-id="reset-btn"]'),
    newRoundBtn:document.querySelector('[data-id="new-round-btn"]'),
    squares:document.querySelectorAll('[data-id="square"]'),
    modal:document.querySelector('[data-id="modal"]'),
    modalText:document.querySelector('[data-id="modal-text"]'),
    modalBtn:document.querySelector('[data-id="modal-btn"]'),
    turn:document.querySelector('[data-id="turn"]')
    },
    
    state:{
        currentplayer:1,
        moves:[]
    },

     getGameStatus(moves){
          
            const p1Moves = moves.filter(move => move.playerId ===1).map(move => +move.squareId);
            const p2Moves  = moves.filter(move => move.playerId ===2).map(move => +move.squareId);

           


             const winingPatterns = [
                [1,2,3],
                [1,5,9],
                [1,4,7],
                [2,5,8],
                [3,5,7],
                [3,6,9],
                [4,5,6],
                [7,8,9],
            ];

            let winner = null ;

            winingPatterns.forEach((pattern) =>{

                const p1Wins = pattern.every((v) => p1Moves.includes(v));
                const p2Wins = pattern.every((v) => p2Moves.includes(v));

                if(p1Wins) winner = 1;
                if(p2Wins) winner = 2;
            }) ;
        

          return {

            status: moves.length === 9 || winner != null ? 'complete' : 'in progress',
            winner,
          };  
    },

  init () {

  Game.registrationEventListeners()

  },

  registrationEventListeners(){
    
    //DONE
    Game.$.menu.addEventListener("click",(event) => {
     Game.$.menuItems.classList.toggle("hidden");

    });

    //TODO

    Game.$.resetBtn.addEventListener("click",(event)=>{
        console.log("reset the game");
    });
    
    //TODO

    Game.$.newRoundBtn.addEventListener("click",(event) => {
        console.log("Add new round");
    });
    
      //TODO

    Game.$.modalBtn.addEventListener("click" , (event) =>{

         Game.state.moves = [];
         Game.$.squares.forEach(square => square.replaceChildren());     
         Game.$.modal.classList.add("hidden");
     });

      //TODO

    Game.$.squares.forEach(square =>{
        square.addEventListener('click', (event)=> {
          
            // Check if there is already a play , if so , return early

             const hasMove = (squareId) => {
                
                const existingMove =Game.state.moves.find(
                    (move) => move.squareId == squareId
                );
                return existingMove !== undefined;
             };
            
            if(hasMove(+square.id)) {
                
                return;
            }

            // Determine which player icon to add to square

            const lastMove = Game.state.moves.at(-1);

            const getOppositePlayer = (playerId) => (playerId === 1 ? 2 : 1);

            const currentplayer = Game.state.moves.length === 0 ? 1 : getOppositePlayer(lastMove.playerId);

            const nextPlayer = getOppositePlayer(currentplayer);

            const squareIcon = document.createElement("i");
            const turnIcon= document.createElement("i");
            const turnLable = document.createElement("p");
            turnLable.innerText = `player ${nextPlayer} , you are up!`;


            if(currentplayer === 1) {
                squareIcon.classList.add("fa-solid","fa-x","yellow");
                turnIcon.classList.add("fa-solid","fa-o","turquoise");
                turnLable.classList = 'turquoise';
            } else {
                 squareIcon.classList.add("fa-solid","fa-o","turquoise");
                 turnIcon.classList.add("fa-solid","fa-x","yellow");
                 turnLable.classList = 'yellow';
            }
               Game.$.turn.replaceChildren(turnIcon,turnLable);

             Game.state.moves.push({

                   squareId : +square.id,
                   playerId: currentplayer,
                  
                  });

            square.replaceChildren(squareIcon);

            // Check if there is a winner or a tie game

            const play = Game.getGameStatus(Game.state.moves);

            if(play.status === 'complete' ){
                Game.$.modal.classList.remove('hidden');
                let message =''
            if (play.winner){
                message = `player ${play.winner} wins!`
             } else {
                message = 'Tie game!'
            }

            Game.$.modalText.textContent= message;
           }
        });
    });
  },
};


window.addEventListener("load",Game.init);

// function init() {
//     const view = new View();

//     this.$.bindGameResetEvent(event =>{
//         console.log("Reset Event!");
//         console.log(event);
//     });

//       this.$.bindNewRoundEvent(event =>{
//         console.log("Reset Event!");
//         console.log(event);
//     });

//       this.$.bindPlayerMoveEvent(event =>{
//         console.log("Reset Event!");
//         console.log(event);
//     });

//     console.log(view.$.turn);


// }

// window.addEventListener("load", init);