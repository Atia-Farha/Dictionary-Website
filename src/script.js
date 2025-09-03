const btnSearch = document.getElementById('btnSearch');
const inputWord = document.getElementById('inputWord');
const result = document.getElementById('result');

btnSearch.addEventListener('click', (e) => {
    e.preventDefault();

    result.textContent = '';
    result.className = '';

    const word = inputWord.value.trim();

    if (word) {
        result.textContent = 'Loading...';
        result.classList.add('loadingText');
        search(word);
    }
});

function search(word) {
    const apiUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(word)}`;

    fetch(apiUrl).then(response => {
        if (response.ok) {
            return response.json();
        } else {
            throw new Error('Error fetching data.');
        }
    }).then(data => {
        result.textContent = '';
        result.className = '';

        result.classList.add('result');

        const entry = data[0];

        const wordText = entry.word;
        const tagWord = document.createElement('h1');
        tagWord.classList.add('titleColor');
        tagWord.textContent = wordText;
        tagWord.classList.add('word');
        result.appendChild(tagWord);

        if (entry.phonetic && entry.phonetic.length > 0) {
            const phonetic = entry.phonetic;
            const tagPhonetic = document.createElement('div');
            tagPhonetic.textContent = phonetic;
            tagPhonetic.classList.add('phonetic');
            result.appendChild(tagPhonetic);
        }

        if (entry.phonetics && entry.phonetics.length > 0) {
            for (const p of entry.phonetics) {
                if (p.audio && p.audio.length > 0) {
                    const audio = p.audio;

                    const tagAudio = document.createElement('audio');
                    tagAudio.src = audio;
                    tagAudio.classList.add('audio');
                    tagAudio.controls = true;
                    result.appendChild(tagAudio);

                    break;
                }
            }
        }

        if (entry.meanings) {
            entry.meanings.forEach(meaning => {
                const meaningBox = document.createElement('div');
                meaningBox.classList.add('paddingBox');

                if (meaning.partOfSpeech && meaning.partOfSpeech.length > 0) {
                    const pos = meaning.partOfSpeech;

                    const tagPos = document.createElement('h2');
                    tagPos.style.margin = '0.5em 0';
                    tagPos.classList.add('titleColor');
                    tagPos.textContent = pos.charAt(0).toUpperCase() + pos.slice(1);
                    meaningBox.appendChild(tagPos);
                }

                if (meaning.definitions && meaning.definitions.length > 0) {
                    const ol = document.createElement('ol');

                    meaning.definitions.forEach(def => {
                        const li = document.createElement('li');
                        li.style.margin = '0 0 1em 0';

                        if (def.definition && def.definition.length > 0) {
                            const definition = def.definition;

                            const tagDefinition = document.createElement('div');
                            tagDefinition.textContent = definition;
                            li.appendChild(tagDefinition);
                        }

                        if (def.synonyms && def.synonyms.length > 0) {
                            const tagTitle = document.createElement('h4');
                            tagTitle.classList.add('titleColor');
                            tagTitle.textContent = 'Synonyms:';
                            li.appendChild(tagTitle);

                            const tagSynonyms = document.createElement('div');
                            tagSynonyms.style.fontStyle = 'italic';
                            tagSynonyms.textContent = def.synonyms.join(', ');
                            li.appendChild(tagSynonyms);
                        }

                        if (def.antonyms && def.antonyms.length > 0) {
                            const tagTitle = document.createElement('h4');
                            tagTitle.classList.add('titleColor');
                            tagTitle.textContent = 'Antonyms:';
                            li.appendChild(tagTitle);

                            const tagAntonyms = document.createElement('div');
                            tagAntonyms.style.fontStyle = 'italic';
                            tagAntonyms.textContent = def.antonyms.join(', ');
                            li.appendChild(tagAntonyms);
                        }

                        if (def.example && def.example.length > 0) {
                            const tagTitle = document.createElement('h4');
                            tagTitle.classList.add('titleColor');
                            tagTitle.textContent = 'Example:';
                            li.appendChild(tagTitle);

                            const example = def.example;

                            const tagExample = document.createElement('div');
                            tagExample.textContent = example;
                            li.appendChild(tagExample);
                        }

                        ol.appendChild(li);
                    });

                    meaningBox.appendChild(ol)
                }

                if (meaning.synonyms && meaning.synonyms.length > 0) {
                    const tagSynonyms = document.createElement('h3');
                    tagSynonyms.textContent = `All Synonyms for ${meaning.partOfSpeech.charAt(0).toUpperCase() + meaning.partOfSpeech.slice(1)}`;
                    tagSynonyms.classList.add('titleColor');
                    meaningBox.appendChild(tagSynonyms);

                    const tagSynonym = document.createElement('div');
                    tagSynonym.style.fontStyle = 'italic';
                    tagSynonym.textContent = meaning.synonyms.join(', ');
                    meaningBox.appendChild(tagSynonym);

                    const br = document.createElement('br');
                    meaningBox.appendChild(br);
                }

                if (meaning.antonyms && meaning.antonyms.length > 0) {
                    const tagAntonyms = document.createElement('h3');
                    tagAntonyms.classList.add('titleColor');
                    tagAntonyms.textContent = `All Antonyms for ${meaning.partOfSpeech.charAt(0).toUpperCase() + meaning.partOfSpeech.slice(1)}`;
                    meaningBox.appendChild(tagAntonyms);

                    const tagAntonym = document.createElement('div');
                    tagAntonym.style.fontStyle = 'italic';
                    tagAntonym.textContent = meaning.antonyms.join(', ');
                    meaningBox.appendChild(tagAntonym);

                    const br = document.createElement('br');
                    meaningBox.appendChild(br);
                }

                result.appendChild(meaningBox);

                const hr = document.createElement('hr');
                result.appendChild(hr);
            });
        }

        if (entry.sourceUrls && entry.sourceUrls.length > 0) {
            const moreBox = document.createElement('div');
            moreBox.classList.add('paddingBox');

            const tagTitle = document.createElement('h2');
            tagTitle.classList.add('titleColor');
            tagTitle.textContent = 'More Info';
            moreBox.appendChild(tagTitle);

            entry.sourceUrls.forEach(url => {
                const tagMoreInfo = document.createElement('a');
                tagMoreInfo.href = url;
                tagMoreInfo.textContent = url;
                tagMoreInfo.target = '_blank';
                moreBox.appendChild(tagMoreInfo);
            })

            result.appendChild(moreBox);
        }
    }).catch(err => {

    });
}