// ==================================================
// ΚΑΤΑΛΟΓΟΣ ΤΕΚΜΗΡΙΩΝ
// Εδώ προσθέτεις τα νέα αρχεία σου.
// ==================================================

const documents = [
  {
    "id": 1,
    "filename": "ΕΦ-ΚΗΡΥΞ-08-03-1924-ΣΥΝΘΗΚΗ-ΛΩΖΑΝΝΗΣ.jpg",
    "title": "Εφημερίδα Κήρυξ, 08/03/1924, Απαγόρευση Συναλλαγών σε ακίνητα μουσουλμάνων, Συνθήκη της Λωζάννης",
    "documentType": "Εφημερίδα",
    "author": "Άγνωστος",
    "donor": "Ιστορικό Αρχείο Κρήτης",
    "year": "1924",
    "fileType": ".jpg",
    "url": "ΕΦ-ΚΗΡΥΞ-08-03-1924-ΣΥΝΘΗΚΗ-ΛΩΖΑΝΝΗΣ.jpg",
    "description": "Εφημερίδα Κήρυξ, 08/03/1924, Απαγόρευση Συναλλαγών σε ακίνητα μουσουλμάνων, Συνθήκη της Λωζάννης"
  },
  {
    "id": 2,
    "filename": "ΕΦ-ΚΗΡΥΞ-20-03-1924-ΜΕΤΑΦΟΡΑ-ΖΩΩΝ-ΥΠΟ-ΑΝΤΑΛΛΑΓΗ-ΜΟΥΣΟΥΛΜΑΝΩΝ.jpg",
    "title": "Εφημερίδα Κήρυξ, 20/03/1924, Αποφάσεις για την μεταφορά των ζώων των υπό μετακίνηση μουσουλμάνων",
    "documentType": "Εφημερίδα",
    "author": "Άγνωστος",
    "donor": "Ιστορικό Αρχείο Κρήτης",
    "year": "1924",
    "fileType": ".jpg",
    "url": "ΕΦ-ΚΗΡΥΞ-20-03-1924-ΜΕΤΑΦΟΡΑ-ΖΩΩΝ-ΥΠΟ-ΑΝΤΑΛΛΑΓΗ-ΜΟΥΣΟΥΛΜΑΝΩΝ.jpg"
  },
  {
    "id": 3,
    "filename": "ΕΦ-ΝΕΑ-ΕΡΕΥΝΑ-03-10-1923-ΙΔΡΥΣΙΣ-ΟΡΦΑΝΟΤΡΟΦΕΙΟΥ-2.jpg",
    "title": "Εφημερίδα Νέα Έρευνα, 03/10/1924, Αναγγελία Ίδρυσης Ορφανοτροφείου",
    "documentType": "Εφημερίδα",
    "author": "Άγνωστος",
    "donor": "Ιστορικό Αρχείο Κρήτης",
    "year": "1924",
    "fileType": ".jpg",
    "url": "ΕΦ-ΝΕΑ-ΕΡΕΥΝΑ-03-10-1923-ΙΔΡΥΣΙΣ-ΟΡΦΑΝΟΤΡΟΦΕΙΟΥ-2.jpg",
    "description": "Εφημερίδα Νέα Έρευνα, 03/10/1924, Αναγγελία Ίδρυσης Ορφανοτροφείου στους χώρους του εγκαταλελειμένου Τεκέ των Μεβλεβήδων"
  },
  {
    "id": 4,
    "filename": "ΨΗΦΙΑΚΗ-ΚΡΗΤΗ.pdf",
    "title": "Ψηφιακή Κρήτη (Ιστοσελίδα Ινστιτούτου Μεσογειακών Σπουδών) - Ο Τεκές των Μεβλεβήδων στα Χανιά",
    "documentType": "Δημοσίευση",
    "author": "Μαρίνος Σαρηγιάννης",
    "donor": "Ινστιτούτο Μεσογειακών Σπουδών",
    "year": "2006",
    "fileType": ".pdf",
    "url": "ΨΗΦΙΑΚΗ-ΚΡΗΤΗ.pdf",
    "description": "Δημοσίευση του Ερευνητή Μαρίνου Σαρηγιάννη στην ιστοσελίδα Ψηφιακή Κρήτη του Ινστιτούτου Μεσογειακών Σπουδών"
  },
  {
    "id": 5,
    "filename": "Ο-ΤΕΚΕΣ-ΤΩΝ-ΜΕΒΛΕΒΗΔΩΝ-ΦΡΑΔΕΛΛΟΣ.pdf",
    "title": "Ο Τεκές των Μεβλεβήδων Δερβίσηδων στα Χανιά, απόσμασμα από το Έν Χανίοις 2019",
    "documentType": "Δημοσίευση",
    "author": "Χρήστος Φραδέλλος",
    "donor": "Χωρίς Παραχωρητή",
    "year": "2019",
    "fileType": ".pdf",
    "url": "Ο-ΤΕΚΕΣ-ΤΩΝ-ΜΕΒΛΕΒΗΔΩΝ-ΦΡΑΔΕΛΛΟΣ.pdf",
    "description": "Δημοσίευση του Θεολόγου Χρήστου Φραδέλλου στην Ετήσια Έκδοση του Δήμου Χανίων Έν Χανίοις 2019"
  },
  {
    "id": 6,
    "filename": "Hanya Mevlevîhânesi.pdf",
    "title": "Hanya Mevlevîhânesi - Έρευνα του Ισμαήλ Καράι με επίκεντρο τον Τεκέ των Μεβλεβήδων στα Χανιά",
    "documentType": "Δημοσίευση",
    "author": "Ισμαήλ Καράι",
    "donor": "Χωρίς Παραχωρητή",
    "year": "1997",
    "fileType": ".pdf",
    "url": "Hanya Mevlevîhânesi.pdf",
  },
  {
    "id": 7,
    "filename": "ΝΕΑ-ΕΡΕΥΝΑ-14-10-1923-ΦΑΚΙΡΙΚΑ-ΠΕΙΡΑΜΑΤΑ.jpg",
    "title": "Εφημερίδα Νέα Έρευνα, 14/10/1923, Περιγραφή Φακιρικών Τελετών που λάμβαναν χώρα στον Τεκέ των Μεβλεβήδων",
    "documentType": "Εφημερίδα",
    "author": "Άγνωστος",
    "donor": "Ιστορικό Αρχείο Κρήτης",
    "year": "1923",
    "fileType": ".jpg",
    "url": "ΝΕΑ-ΕΡΕΥΝΑ-14-10-1923-ΦΑΚΙΡΙΚΑ-ΠΕΙΡΑΜΑΤΑ.jpg",
  },
  {
    "id": 8,
    "filename": "ΕΦ-ΚΗΡΥΞ-08-05-1924-ΑΝΤΑΛΛΑΓΗ-ΠΛΗΘΥΣΜΩΝ.jpg",
    "title": "Εφημερίδα Κήρυξ, 08/05/1924, Οδηγίες συμμόρφωσης προς τους υπό ανταλλαγή μουσουλμάνους, ημέρα αναχώρησης",
    "documentType": "Εφημερίδα",
    "author": "Άγνωστος",
    "donor": "Ιστορικό Αρχείο Κρήτης",
    "year": "1924",
    "fileType": ".jpg",
    "url": "ΕΦ-ΚΗΡΥΞ-08-05-1924-ΑΝΤΑΛΛΑΓΗ-ΠΛΗΘΥΣΜΩΝ.jpg",
  },
  {
    "id": 9,
    "filename": "ΧΑΡΤΗΣ-ΕΦ-Ν-ΜΝΗΕΙΩΝ.jpg",
    "title": "Χάρτης Σχολικού Συγκροτήματος Κουμπέ Δήμου Χανίων και Παραρτήματος Προστασίας Παιδιών και Νέων Χανίων",
    "documentType": "Εικόνα / Carte Postale",
    "author": "7η Εφορεία Νεώτερων Μνημείων",
    "donor": "Χωρίς Παραχωρητή",
    "year": "1980",
    "fileType": ".jpg",
    "url": "ΧΑΡΤΗΣ-ΕΦ-Ν-ΜΝΗΕΙΩΝ.jpg",
  },
   {
    "id": 10,
    "filename": "ISMAIL-KARAI-DIAGRAMMA.jpg",
    "title": "Χάρτης Κτηριακού Συγκροτήματος - Κήπων του Τεκέ των Μεβλεβήδων",
    "documentType": "Εικόνα / Carte Postale",
    "author": "Ισμαήλ Καράι",
    "donor": "Χωρίς Παραχωρητή",
    "year": "1997",
    "fileType": ".jpg",
    "url": "ISMAIL-KARAI-DIAGRAMMA.jpg",
  },
  {
    "id": 11,
    "filename": "ΑΡΧΕΙΟ-ΟΘΩΜΑΝΙΚΗΣ-ΤΡΑΠΕΖΑΣ.pdf",
    "title": "Χειρόγραφη επιστολή Προέδρου της Μουσουλμανικής Κοινότητας Χανίων προς την Γενική Διοίκηση Κρήτης για το Μουσουλμανικό Νεκροταφείο (20/08/1920)",
    "documentType": "Χειρόγραφο",
    "author": "Σεμσιδεδεζαδές Μουσταφάς Βερδουντίν του Μεχμέτ Σεμσουντίν",
    "donor": "Ιστορικό Αρχείο Κρήτης",
    "year": "1920",
    "fileType": ".pdf",
    "url": "ΑΡΧΕΙΟ-ΟΘΩΜΑΝΙΚΗΣ-ΤΡΑΠΕΖΑΣ.pdf",
  },
  {
    "id": 12,
    "filename": "CARTE-POSTALE-1.jpg",
    "title": "Καρτ Ποστάλ - Carte Postale 'Μοναστήρι των περιστρεφόμενων δερβίσηδων στα Χανιά (Κρήτη)'",
    "documentType": "Εικόνα / Carte Postale",
    "author": "Άγνωστος",
    "donor": "Ιστορικό Αρχείο Κρήτης",
    "year": "Άγνωστο",
    "fileType": ".jpg",
    "url": "CARTE-POSTALE-1.jpg",
  },
  {
    "id": 13,
    "filename": "CARTE-POSTALE-2.jpg",
    "title": "Καρτ Ποστάλ - Carte Postale 'Suleyman Semsi Dede, Ιδρυτής του Τεκέ των Μεβλεβί στα Χανιά (1880)'",
    "documentType": "Εικόνα / Carte Postale",
    "author": "Άγνωστος",
    "donor": "Άγνωστος",
    "year": "Άγνωστο",
    "fileType": ".jpg",
    "url": "CARTE-POSTALE-2.jpg",
  },
  {
    "id": 14,
    "filename": "CARTE-POSTALE-3.jpg",
    "title": "Φωτογραφία 'Τάφος Χατζή Μουσταφά'",
    "documentType": "Εικόνα / Carte Postale",
    "author": "Άγνωστος",
    "donor": "Άγνωστος",
    "year": "Άγνωστο",
    "fileType": ".jpg",
    "url": "CARTE-POSTALE-3.jpg",
  }
  
];

// ==================================================
// ΤΕΛΟΣ ΚΑΤΑΛΟΓΟΥ
// ==================================================


const resultsElement = document.getElementById("results");
const resultsInfo = document.getElementById("resultsInfo");

const searchInput = document.getElementById("search");
const typeFilter = document.getElementById("typeFilter");
const authorFilter = document.getElementById("authorFilter");
const donorFilter = document.getElementById("donorFilter");
const yearFilter = document.getElementById("yearFilter");
const fileTypeFilter = document.getElementById("fileTypeFilter");

const modal = document.getElementById("previewModal");
const modalBody = document.getElementById("modalBody");
const modalTitle = document.getElementById("modalTitle");


// Αναγνώριση τύπου αρχείου

function getFileType(item) {
  if (item.fileType) {
    return String(item.fileType).toUpperCase().replace(".", "");
  }

  const filename = item.url || item.filename || "";
  return filename.split(".").pop().toUpperCase();
}


// Διαδρομή αρχείου

function getFileUrl(item) {
  if (!item.url) return null;

  try {
    return new URL(item.url, window.location.href).href;
  } catch (error) {
    return null;
  }
}


// Μικρογραφία

function createThumbnail(item) {
  const container = document.createElement("div");
  container.className = "thumbnail";

  const fileType = getFileType(item);

  const imageUrl = item.thumbnail
    ? getFileUrl({ url: item.thumbnail })
    : getFileUrl(item);

  if (
    imageUrl &&
    (
      item.thumbnail ||
      ["JPG", "JPEG", "PNG", "GIF", "WEBP"].includes(fileType)
    )
  ) {
    const img = document.createElement("img");
    img.src = imageUrl;
    img.alt = item.title || "Τεκμήριο";

    img.onerror = function() {
      container.textContent = "Δεν υπάρχει προεπισκόπηση";
    };

    container.appendChild(img);
  } else {
    container.textContent = fileType || "ΑΡΧΕΙΟ";
  }

  return container;
}


// Κάρτα τεκμηρίου

function createCard(item) {
  const card = document.createElement("article");
  card.className = "card";

  card.appendChild(createThumbnail(item));

  const content = document.createElement("div");
  content.className = "content";

  const title = document.createElement("h3");
  title.textContent = item.title || item.filename || "Χωρίς τίτλο";

  content.appendChild(title);

  const metadata = document.createElement("div");
  metadata.className = "metadata";

  const fields = [
    ["Είδος", item.documentType],
    ["Δημιουργός", item.author],
    ["Παραχώρηση", item.donor],
    ["Έτος", item.year],
    ["Τύπος αρχείου", getFileType(item)]
  ];

  fields.forEach(function(field) {
    if (field[1] !== undefined && field[1] !== null && field[1] !== "") {
      const line = document.createElement("div");

      const strong = document.createElement("strong");
      strong.textContent = field[0] + ": ";

      line.appendChild(strong);
      line.appendChild(document.createTextNode(String(field[1])));

      metadata.appendChild(line);
    }
  });

  content.appendChild(metadata);

  if (item.description) {
    const description = document.createElement("div");
    description.className = "description";
    description.textContent = item.description;
    content.appendChild(description);
  }

  const actions = document.createElement("div");
  actions.className = "actions";

  const previewButton = document.createElement("button");
  previewButton.textContent = "Προεπισκόπηση";

  previewButton.addEventListener("click", function() {
    openPreview(item);
  });

  actions.appendChild(previewButton);

  const fileUrl = getFileUrl(item);

  if (fileUrl) {
    const openLink = document.createElement("a");
    openLink.href = fileUrl;
    openLink.target = "_blank";
    openLink.rel = "noopener";
    openLink.className = "link";
    openLink.textContent = "Άνοιγμα";

    actions.appendChild(openLink);

    //const downloadLink = document.createElement("a");
    //downloadLink.href = fileUrl;
    //downloadLink.download = item.filename || "";
    //downloadLink.className = "link";
    //downloadLink.textContent = "Λήψη";

    //actions.appendChild(downloadLink);
  }

  content.appendChild(actions);
  card.appendChild(content);

  return card;
}


// Προεπισκόπηση

function openPreview(item) {
  const fileUrl = getFileUrl(item);

  if (!fileUrl) {
    alert("Δεν έχει οριστεί διαδρομή αρχείου.");
    return;
  }

  const type = getFileType(item);

  modalTitle.textContent = item.title || item.filename || "Προεπισκόπηση";
  modalBody.replaceChildren();

  let element;

  if (["JPG", "JPEG", "PNG", "GIF", "WEBP"].includes(type)) {
    element = document.createElement("img");
    element.src = fileUrl;
  } else if (type === "PDF") {
    element = document.createElement("iframe");
    element.src = fileUrl;
    element.title = "Προεπισκόπηση PDF";
  } else if (["MP4", "WEBM", "OGG"].includes(type)) {
    element = document.createElement("video");
    element.src = fileUrl;
    element.controls = true;
  } else {
    const message = document.createElement("p");
    message.textContent =
      "Δεν υποστηρίζεται προεπισκόπηση αυτού του τύπου αρχείου. Χρησιμοποίησε το Άνοιγμα ή τη Λήψη.";

    modalBody.appendChild(message);
    modal.classList.add("open");
    return;
  }

  modalBody.appendChild(element);
  modal.classList.add("open");
}


// Κλείσιμο παραθύρου

function closePreview() {
  modal.classList.remove("open");
  modalBody.replaceChildren();
}

document.getElementById("closeModal")
  .addEventListener("click", closePreview);

modal.addEventListener("click", function(event) {
  if (event.target === modal) closePreview();
});

document.addEventListener("keydown", function(event) {
  if (event.key === "Escape") closePreview();
});


// Αναζήτηση και φίλτρα

function renderDocuments() {
  const search = searchInput.value.trim().toLowerCase();
  const type = typeFilter.value.toLowerCase();
  const author = authorFilter.value.trim().toLowerCase();
  const donor = donorFilter.value.toLowerCase();
  const year = yearFilter.value.trim().toLowerCase();
  const fileType = fileTypeFilter.value.toUpperCase();

  const filtered = documents.filter(function(item) {
    const searchable = [
      item.filename,
      item.title,
      item.documentType,
      item.author,
      item.donor,
      item.year,
      item.fileType,
      item.description
    ].filter(Boolean).join(" ").toLowerCase();

    return (
      (!search || searchable.includes(search)) &&
      (!type || String(item.documentType || "").toLowerCase() === type) &&
      (!author || String(item.author || "").toLowerCase().includes(author)) &&
      (!donor || String(item.donor || "").toLowerCase() === donor) &&
      (!year || String(item.year || "").toLowerCase().includes(year)) &&
      (!fileType || getFileType(item) === fileType)
    );
  });

  resultsElement.replaceChildren();

  resultsInfo.textContent =
    "Βρέθηκαν " + filtered.length + " από " + documents.length + " τεκμήρια.";

  if (filtered.length === 0) {
    const empty = document.createElement("div");
    empty.className = "empty";
    empty.textContent = documents.length
      ? "Δεν βρέθηκαν τεκμήρια με αυτά τα κριτήρια."
      : "Δεν υπάρχουν ακόμη τεκμήρια στον κατάλογο.";

    resultsElement.appendChild(empty);
    return;
  }

  filtered.forEach(function(item) {
    resultsElement.appendChild(createCard(item));
  });
}


// Ενεργοποίηση φίλτρων

[
  searchInput,
  typeFilter,
  authorFilter,
  donorFilter,
  yearFilter,
  fileTypeFilter
].forEach(function(element) {
  element.addEventListener("input", renderDocuments);
  element.addEventListener("change", renderDocuments);
});


// Αρχική εμφάνιση

renderDocuments();


// Αυτόματη αναφορά ύψους σε iframe

(function() {
  function reportArchiveHeight() {
    const body = document.body;
    const html = document.documentElement;
    if (!body || !html) return;

    let maxBottom = 0;
    for (const el of body.children) {
      const rect = el.getBoundingClientRect();
      if (rect.height > 0) {
        maxBottom = Math.max(maxBottom, rect.bottom + window.scrollY);
      }
    }

    const height = Math.ceil(
      Math.max(maxBottom, body.scrollHeight, html.scrollHeight)
    );

    if (height > 0 && window.parent && window.parent !== window) {
      window.parent.postMessage({ archiveFrameHeight: height }, "*");
    }
  }

  window.addEventListener("load", function() {
    reportArchiveHeight();
    setTimeout(reportArchiveHeight, 200);
    setTimeout(reportArchiveHeight, 800);
  });

  if (typeof ResizeObserver !== "undefined") {
    const ro = new ResizeObserver(reportArchiveHeight);
    ro.observe(document.documentElement);
    if (document.body) ro.observe(document.body);
  }

  setInterval(reportArchiveHeight, 1000);
})();