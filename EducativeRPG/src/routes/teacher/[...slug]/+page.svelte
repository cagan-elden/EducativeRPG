<script>
    import rendMD, { clearTags } from "@caganelden/markdjs";
    import { enhance } from "$app/forms";
    import createArrayLiteral from "#lib/tools/stringManipulator.js";

    let { data }    = $props();
    let { teacher, subjects } = data;

    let questionDialog;
    let questionText = $state('');
    let questionType = $state('mcq');

    let letterArr = ['A','B','C','D'];

    let answers       = $state(['','','','']);
    let correctAnswer = $state(0);

</script>

<div class="crud-header">
    <h1>anasayfa</h1>
</div>

<dialog class="crud-dialog" bind:this={ questionDialog } style="min-width: 725px;">

    <div class="dialog-body">
        <div class="md-container">
            <div class="md-editor">
                <div class="editor-header">
                    <h2>soru ekle</h2>
                </div>

                <form action="?/insertQuestion" method="POST"
                use:enhance={

                    ({ formData }) => {
                        formData.set('questionType', questionType);

                        // checking question types
                        let choices;
                        let correctFinal;

                        if (questionType === 'frq') {
                            choices = [answers[0],'','',''];
                            correctFinal = 0;
                        } else {
                            choices = answers;
                            correctFinal = correctAnswer;
                        }

                        formData.set('questionChoices', createArrayLiteral(choices));
                        formData.set('correctAnswer', correctFinal);
        
                        return async ({ update }) => {
                            await update();
                        };
                    }

                }>
                
                    <div class="form-object">
                        <label for="subject"><strong>tema: </strong></label>
                        <select name="subject">
                            {#each subjects as subject}
                                <option value="{ subject.subject_id }">{ subject.subject_title }</option>
                            {/each}
                        </select>
                    </div>

                    <div class="form-object">
                        <label for="format"><strong>format: </strong></label>
                        <select name="format" bind:value={ questionType }>
                            <option value="mcq">çoktan seçmeli</option>
                            <option value="frq">açık uçlu</option>
                        </select>
                    </div>

                    <textarea name="questionText" id="questionTextarea" placeholder="soru yazın ..." bind:value={ questionText }></textarea>

                    {#if questionType === 'mcq' }
                        <div class="form-object" id="response-container">
                            {#each answers as answer, i }
                                <div class="choice-container">
                                    <input type="text" name="response" autocomplete="off" bind:value={ answers[i] } placeholder="{ letterArr[i] } şıkkı">
                                    <input type="radio" name="correct{ letterArr[i] }" class="radio" bind:group={ correctAnswer } value={i} >
                                </div>
                            {/each}
                        </div>
                    {:else}
                        <input type="text" placeholder="doğru cevap ..." id="frqAnswer" style="margin-top: 0.5em;" bind:value={ answers[0] }>
                    {/if}

                    <button type="submit">ekle</button>
                </form>
            </div>

            <div class="md-parser">
                <div class="parser-header">
                    <h2>markdown önizleme</h2>
                </div>
                <div class="parser-container">
                    <div class="question-container">
                        {@html rendMD(questionText) }
                    </div>

                    <div class="answer-container">
                        {#if questionType === 'mcq'}
                            <div class="mcq-container">
                                {#each answers as answer}
                                    <button class="mcq-answer">
                                        {@html clearTags(answer)}
                                    </button>
                                {/each}
                            </div>
                        {:else}
                            <strong>Cevap: </strong>
                            {@html clearTags(answers[0]) }
                        {/if}
                    </div>
                </div>
            </div>
        </div>
    </div>
</dialog>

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
                    <button onclick={ questionDialog.showModal() }>soru ekle</button>
                </div>
            </div>

            <div class="card">
                <div class="card-header">
                    <h2>kullanım rehberi</h2>
                </div>

                <div class="card-body">
                    <span class="info">Soru yazma sistemi <a href="https://www.markdownguide.org/" target="_blank">markdown</a> adlı biçimleme dili ile yapılır.</span>
                    <span class="info"><strong>HTML</strong> karakterleri <code>@caganelden/markdjs</code> tarafından kabul edilmez.</span>
                </div>
                
                <div class="card-footer">
                    <button>kullanıma dair bilgiler</button>
                </div>
            </div>
        </div>
    </div>
</div>