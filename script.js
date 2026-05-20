/*
  REGOLE
  - Solo const/let, mai var.
  - DOM con querySelector / querySelectorAll.
  - Eventi con addEventListener (mai onclick inline nell'HTML).
*/
const formTask = document.querySelector("#form-task");
const campoTask = document.querySelector("#campo-task");
const errore = document.querySelector("#errore");
const listaTask = document.querySelector("#lista-task");
const contatore = document.querySelector("#contatore");
const contenitoreFiltri = document.querySelector(".filtri");

let tasks = [
  { id: 1, testo: "Studiare JavaScript", completato: false },
  { id: 2, testo: "Scrivere la ToDoList", completato: false },
  { id: 3, testo: "Bere il caffe", completato: false },
  { id: 4, testo: "Ripassare gli eventi DOM", completato: false },
  { id: 5, testo: "Salvare il Mondo (consigliato)", completato: false },
];
// Ogni task: { id: number, testo: string, completato: boolean }

let filtro = "tutti"; // "tutti" | "attivi" | "completati"

/* SCRIVI QUI LE TUE FUNZIONI E I TUOI LISTENER:
   1. Listener sul submit di #form-task (preventDefault, validazione, push, render)
   2. Funzione rendiLista() (filtra, crea <li>, aggiorna contatore)
   3. Listener su #lista-task con event delegation (Elimina + checkbox)
   4. Listener sui button .filtri (cambia filtro, classe attivo, render)
   EXTRA: localStorage per persistenza
*/

// 1 listener sul submit

formTask.addEventListener("submit", (e) => {
  // preventDefault per evitare caricamento pagina di base
  e.preventDefault();

  // value.trim per togliere spazi vuoti
  const testoTask = campoTask.value.trim();

  //mostra errore se in submit il capmpo di testo è vuoto
  if (testoTask === "") {
    errore.textContent = "Scrivi qualcosa prima di aggiungere!";
  } else {
    // oppure svuota il l'errore precedenre
    errore.textContent = "";

    //data attuale per ogni task aggiunto
    const nuovoTask = {
      id: Date.now(),
      testo: testoTask,
      completato: false,
    };

    //aggiunge il testo nei tasks gia creati
    tasks.push(nuovoTask);

    //rilascia vuoto il campo input
    campoTask.value = "";

    //aggiorna pagina
    rendiLista();
  }
});

//2 creo la function rendilista

function rendiLista() {
  // svuoto lista
  listaTask.innerHTML = "";

  // Contatore locale per i task attivi
  let contatoreAttivi = 0;

  // ciclo per scorrere i tasks
  for (let i = 0; i < tasks.length; i++) {
    const task = tasks[i];

    // aumenta gli attivi per ogni task non completato
    if (task.completato === false) {
      contatoreAttivi++;
    }

    // filtro attivi e completati
    if (filtro === "attivi" && task.completato === true) {
      continue; // skippo i completati
    }
    if (filtro === "completati" && task.completato === false) {
      continue; // skippo gli attivi
    }

    // li per elementi lista
    const li = document.createElement("li");
    li.dataset.id = task.id;
    // creo un input per le checkbox
    const checkbox = document.createElement("input");
    //creo la checkbox stessa
    checkbox.type = "checkbox";
    //se spunto la checkbox mi filtra il task completato
    checkbox.checked = task.completato;

    checkbox.classList.add("spunta-task");
    //con dataset aggiungo id e salvo id dentro html della checkbox
    checkbox.dataset.id = task.id;

    // creo il testo di ogni riga span
    const span = document.createElement("span");
    span.textContent = task.testo;
    // se completo lo posso sbarrare (lo appendo al css)
    if (task.completato === true) {
      span.classList.add("completato-testo");
    }

    // creo il bottone elimina
    const bottoneElimina = document.createElement("button");
    bottoneElimina.textContent = "Elimina";
    bottoneElimina.classList.add("btn-elimina");
    // salvo id dentro html del bottone
    bottoneElimina.dataset.id = task.id;

    // appendo la checkbox, la span e il bottone alla lista
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(bottoneElimina);

    //aggiungo i miei li alla lista vera
    listaTask.appendChild(li);
  }

  //aggiorno il contatore prima di ricaricare la pagina
  contatore.textContent = contatoreAttivi;
}

// ricaricare sempre la lista iniziale
rendiLista();

// 3. metto un listener su elimina per dirgli cosa fare nella mia lista
listaTask.addEventListener("click", (event) => {
  // se tocco bottone elimina
  if (event.target.classList.contains("btn-elimina")) {
    // vai all id della stessa riga e trasformalo in un number per sapere posizione in array
    const idDaEliminare = Number(
      event.target.closest("li").querySelector(".btn-elimina").dataset.id,
    );

    // ora che ho id e indice array lo elimino davvero
    tasks = tasks.filter((task) => task.id !== idDaEliminare);

    // ricarico sempre la lista intatta
    rendiLista();
  }
});
//qui utilizzo event delegation per capire cosa fa il click
// e per dare il bubbling(sfarfallio all evento in console
//  e farlo saltare all occhio senza appesantire
// il browser con 10392 addeventlistener)

// 4. listener per dare un senso allo spunto della checkbox
listaTask.addEventListener("change", (event) => {
  // se spunto una checkbox
  if (event.target.type === "checkbox") {
    // dammi l'id dell elemento in lista e trasformalo in numero
    const liPadre = event.target.closest("li");
    const idCercato = Number(liPadre.dataset.id);

    // uso un for if per cercarlo nell array
    for (let i = 0; i < tasks.length; i++) {
      if (tasks[i].id === idCercato) {
        //quando lo trovi spuntalo come checked/completato
        tasks[i].completato = event.target.checked;
      }
    }

    //mi rido la solita ricarica di default
    rendiLista();
  }
});

// 5. Listener sui filtri per capire cosa succede quando li clicco
contenitoreFiltri.addEventListener("click", (event) => {
  // se clicco un bottone filtro dei 3
  if (event.target.tagName === "BUTTON") {
    // filtra davvero le mie tasks
    filtro = event.target.dataset.filtro;

    // dai bottoni collegati al css e html
    const tuttiIButtons = contenitoreFiltri.querySelectorAll("button");
    //fammi un ciclo for
    for (
      let i = 0;
      i < tuttiIButtons.length;
      i++
    ) //e togli il css scuro dai bottoni non cliccati
    {
      tuttiIButtons[i].classList.remove("attivo");
    }

    // e accendi il css scuro al bottone cliccato
    event.target.classList.add("attivo");

    //solito default di lista
    rendiLista();
  }
});
