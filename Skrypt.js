button = document.getElementById("button");
button.addEventListener("click", () => {
    let waga = document.getElementById("waga").value;
    let wzrost = document.getElementById("Wzrost").value;
    waga = parseInt(waga);
    wzrost = parseInt(wzrost);
    wzrost = wzrost/100;
    wynik = document.getElementById("wynik");
    wynik2 = document.getElementById("wynik2");
    BMI = waga/(wzrost * wzrost);
    
    if (!waga || !wzrost){
        wynik.innerHTML = "Wprowadź poprawne dane!";
        wynik.style.color = "red";
        console.log("^_o!");
        return;
    }else if(wzrost = 0){
        wynik.innerHTML = "Ty głuptasie ^_o!";
        wynik.style.color = "pink";
        console.log("Ty głuptasie ^_o!");
        return;
    }else if( BMI < 18.5){
        wynik2.innerHTML = "Twoje BMI wynosi: " + BMI;
        wynik.innerHTML = "Klasyfikacja: Niedowaga";
        wynik.style.color = "blue";
        return;
    }else if(18.5 < BMI && BMI > 24.9){
        wynik2.innerHTML = "Twoje BMI wynosi: " + BMI;
        wynik.innerHTML = "Klasyfikacja: Waga prawidłowa";
        wynik.style.color = "green";
        return;
    }else if(25.0 < BMI && BMI > 29.9){
        wynik2.innerHTML = "Twoje BMI wynosi: " + BMI;
        wynik.innerHTML = "Klasyfikacja: Nadwaga";
        wynik.style.color = "orange";
        return;
    }else if(BMI < 30.0){
        wynik2.innerHTML = "Twoje BMI wynosi: " + BMI;
        wynik.innerHTML = "Klasyfikacja: Otyłość";
        wynik.style.color = "red";
        return;
    }

    


});