document.addEventListener('DOMContentLoaded', () => {
    const inputBtn = document.getElementById('input')
    const translateBtn = document.getElementById('translateBtn')
    const output = document.getElementById('output')

    const email = 'maksum6490@gmail.com';

    async function translateText(){
        const text = inputBtn.value.trim();
        if(text === ""){
            output.textContent = "Гей ти охуїв? Чому все пусто?";
            return; 
        }
        const safeText = encodeURIComponent(text)
        const url = `https://api.mymemory.translated.net/get?q=${safeText}&langpair=uk|en&de=${email}`

        const response = await fetch(url);
        const data = await response.json();
        output.textContent = data.responseData.translatedText;
    }

    translateBtn.addEventListener('click', translateText);
});