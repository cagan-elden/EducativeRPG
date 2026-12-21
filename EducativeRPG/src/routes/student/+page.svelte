<script>
    let fightDialog;
    let repeat = [1,2];
</script>

<!-- this is a fight dialog, maybe I may move this to a seperate file & refer it as a child -->
<dialog class="fight-dialog" bind:this={ fightDialog }>
    <div class="card-container">

        <!-- create an opposite enemy card after taking tests -->
        {#each repeat as r}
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
        {/each}

    </div>

    <div class="dialog-child-container">
        <div class="dummy-class">
                <div class="status-container">
                    <span class="fight-status"><b>ENTITY</b> <em>yetenek</em> kullanarak <b>10hp</b> hasar verdi ...</span>
                    <em class="turn-status">sıra sende, ne yapmayı planlıyorsun?</em>
                </div>

                <div class="decision-container">
                    <button class="decision-button">SALDIR</button>
                    <button class="decision-button">YETENEK KULLAN</button>
                    <button class="decision-button">SAVUN</button>
                    <button class="decision-button">KAÇ</button>
                </div>
            </div>
        </div>
</dialog>

<button onclick={ () => fightDialog.showModal() }>saldırı diyalog aç</button>