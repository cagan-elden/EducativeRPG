<script>
    let fightDialog;
</script>

<!-- this is a fight dialog, maybe I may move this to a seperate file & refer it as a child -->
<dialog class="fight-dialog" bind:this={ fightDialog }>
    <div class="card-container">

        <div class="game-card" id="player-card">
            <div class="card-header">
                <img src="/gameAssets/cards/test-card.jpg" alt="couldn't load asset ..." draggable="false" class="card-img">
            </div>

            <div class="card-body">
                <h3 class="card-title">HERO</h3>

                <div class="card-info">
                    <span><b>ruh hâli</b> : mutlu</span>
                    <span><progress value="60" class="health-bar"></progress> 100/100 hp</span>
                </div>
            </div>
        </div>
        
        <div class="game-card" id="enemy-card">
            
        </div>
    </div>
</dialog>

<button onclick={ () => fightDialog.showModal() }>saldırı diyalog aç</button>