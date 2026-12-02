function chiffre(ch) {
  let i = 0;
  while (i < ch.length && ch[i] >= "0" && ch[i] <= "9") {
    i++;
  }
  return i == ch.length;
}

function alphaNom(ch) {
  if (ch.length == 0) {
    return false;
  }
  let i = 0;
  while (
    i < ch.length &&
    ((ch[i] >= "A" && ch[i] <= "Z") ||
      (ch[i] >= "a" && ch[i] <= "z") ||
      ch[i] == " ")
  ) {
    i++;
  }
  return i == ch.length;
}

function verifRes() {
  let nom = document.getElementById("nom").value;
  if (alphaNom(nom) == false || nom.length < 3) {
    alert("Nom invalide");
    return false;
  }

  let tel = document.getElementById("telephone").value;
  if (chiffre(tel) == false || tel.length != 8) {
    alert("Téléphone invalide (8 chiffres)");
    return false;
  }

  let dateRes = document.getElementById("date").value;
  if (dateRes == "") {
    alert("Date non choisie");
    return false;
  }

  let heureIdx = document.getElementById("heure").selectedIndex;
  if (heureIdx == 0) {
    alert("Heure non choisie");
    return false;
  }

  return true;
}

function verifEmail(ch) {
  let posAt = ch.indexOf("@");
  let posPoint = ch.lastIndexOf(".");
  if (
    posAt < 1 ||
    posPoint < posAt + 2 ||
    posPoint == ch.length - 1 ||
    ch.indexOf(" ") != -1
  ) {
    return false;
  }
  return true;
}

function verifCon() {
  let nom = document.getElementById("contactNom").value;
  if (alphaNom(nom) == false || nom.length < 3) {
    alert("Nom et prénom invalides");
    return false;
  }

  let email = document.getElementById("contactEmail").value;
  if (verifEmail(email) == false) {
    alert("Adresse email invalide");
    return false;
  }

  let sujet = document.getElementById("sujet").value;
  if (sujet.length < 3) {
    alert("Sujet trop court (minimum 3 caractères)");
    return false;
  }

  let msg = document.getElementById("message").value;
  if (msg.length < 10) {
    alert("Message trop court (minimum 10 caractères)");
    return false;
  }

  return true;
}
