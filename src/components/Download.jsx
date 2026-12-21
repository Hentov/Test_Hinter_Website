import '../css/Download.css'
const requierments = [
    "windows 10",
    "Интернет",
    "Ученичекса карта",
];
const isReady=true;

function Download(){
    return (
        <section id="download">
            <h2>Изтегли Test Hinter</h2>
            <p>Безплатно за всички ученици</p>
                    <div className="download-card">
                        <p>Версия 0.1</p>
                        <ul>

                            {requierments.map((r) => <li key={r}>{r}</li>)}
                        </ul>
                            {isReady ? (<a href="https://github.com/Hentov/Test_Hinter_Website/releases/latest/download/TestHinter-Windows.zip">Изтегли за Windows</a>) : (<p>Очаквайте скоро</p>)}
                    </div>
        </section>

    );
}
export default Download;