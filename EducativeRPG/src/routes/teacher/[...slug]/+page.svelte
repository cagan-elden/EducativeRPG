<script>
    let { data }    = $props();
    let { teacher } = data;
</script>

<div class="crud-header">
    <h1>anasayfa</h1>
</div>

<div class="crud-body">
    <div class="column-direction">
        <div class="crud-info">
            <span><b>kod:</b> { teacher[0].teacher_key }</span>
            <span><b>alan:</b> { teacher[0].teacher_profession }</span>

            <span style="margin-top: 0.5em;"><b>soru sayısı:</b> 0</span>
        </div>

        <div class="row-direction">
            <div class="card">
                <div class="card-header">
                    <h2>eklediğiniz son soru</h2>
                </div>

                <div class="card-body">
                    <span id="question-text">
                        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quia excepturi ullam alias cumque aliquid. Recusandae autem quisquam voluptas, cum dicta quis eum, ab assumenda mollitia deserunt eaque ea corporis cupiditate ...
                    </span>
                </div>
                
                <div class="card-footer">
                    <button>soru ekle</button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>kullanım rehberi</h2>
                </div>

                <div class="card-body">
                    <span class="info">Soru yazma sistemi <a href="https://www.markdownguide.org/">markdown</a> adlı biçimleme dili ile yapılır.</span>
                    <span class="info"><strong>HTML</strong> karakterleri <code>@caganelden/markdjs</code> tarafından kabul edilmez.</span>
                </div>
                
                <div class="card-footer">
                    <button>kullanıma dair bilgiler</button>
                </div>
            </div>
        </div>
    </div>
</div>