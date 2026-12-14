// ======================================================
// SERVICE STATUS CHECK
// ======================================================

fetch("status.json?v=" + Date.now())
    .then(res => res.json())
    .then(data => {

        if (!data.active) {

            document.body.innerHTML =
                "<h2>Service Disabled</h2>";

        }

    })
    .catch(error => {

        console.error(
            "Status check failed:",
            error
        );

    });



// ======================================================
// DAILY RELOAD AT 12 PM
// ======================================================

function scheduleDailyReload() {

    const now = new Date();

    const nextReload = new Date();

    nextReload.setHours(
        12,
        0,
        0,
        0
    );


    if (now > nextReload) {

        nextReload.setDate(
            nextReload.getDate() + 1
        );

    }


    const timeUntilReload =
        nextReload - now;


    setTimeout(() => {

        location.reload();

    }, timeUntilReload);

}


scheduleDailyReload();



// ======================================================
// COMMON MILK VALUE CALCULATION
// ======================================================
//
// ORIGINAL CALCULATION FORMULAS
// KEPT EXACTLY THE SAME.
//
// ======================================================

function calculateMilkValue(
    milk,
    fat,
    snf,
    rate,
    method
) {

    let snfPerKg;
    let snfPerKgRate;
    let powderValue;

    let fatPerKg;
    let fatPerKgRate;
    let fatValue;

    let totalValue;
    let avgRate;



    // ==================================================
    // 60 / 40
    // ==================================================

    if (method === "60/40") {

        snfPerKg =
            Math.floor(
                milk * snf / 100 * 100
            ) / 100;


        snfPerKgRate =
            Math.floor(
                rate * 40 / 8.5 * 100
            ) / 100;


        powderValue =
            Math.floor(
                snfPerKg *
                snfPerKgRate *
                100
            ) / 100;


        fatPerKg =
            Math.floor(
                fat * milk / 100 * 100
            ) / 100;


        fatPerKgRate =
            Math.floor(
                rate * 60 / 6.5 * 100
            ) / 100;


        fatValue =
            Math.floor(
                fatPerKg *
                fatPerKgRate *
                100
            ) / 100;

    }


    // ==================================================
    // 52 / 48
    // ==================================================

    else if (method === "52/48") {

        snfPerKg =
            Math.floor(
                milk * snf / 100 * 100
            ) / 100;


        snfPerKgRate =
            Math.floor(
                rate * 48 / 9 * 100
            ) / 100;


        powderValue =
            Math.floor(
                snfPerKg *
                snfPerKgRate *
                100
            ) / 100;


        fatPerKg =
            Math.floor(
                fat * milk / 100 * 100
            ) / 100;


        fatPerKgRate =
            Math.floor(
                rate * 52 / 6.5 * 100
            ) / 100;


        fatValue =
            Math.floor(
                fatPerKg *
                fatPerKgRate *
                100
            ) / 100;

    }



    // ==================================================
    // TOTAL VALUE
    // ==================================================

    totalValue =
        powderValue +
        fatValue;


    let totalValueInteger =
        Math.floor(
            totalValue
        );


    avgRate =
        totalValueInteger /
        milk;


    let avgRateDisplay =
        Math.floor(
            avgRate * 100
        ) / 100;


    // ==================================================
    // THEKEDAAR CONSOLE LOG
    // ==================================================

    console.log("========== THEKEDAAR ==========");

    console.log("Fat Kg:", fatPerKg);

    console.log("Fat Rate:", fatPerKgRate);

    console.log("SNF Kg:", snfPerKg);

    console.log("SNF Rate:", snfPerKgRate);

    console.log("Fat Amount:", fatValue);

    console.log("SNF Amount:", powderValue);

    console.log("Total Amount:", totalValue);

    console.log("===============================");


    return {

        snfPerKgRate:
            snfPerKgRate,

        fatPerKgRate:
            fatPerKgRate,

        powderValue:
            powderValue,

        fatValue:
            fatValue,

        totalValue:
            totalValue,

        avgRate:
            avgRateDisplay,

        // Additional output values
        snfPerKg:
            snfPerKg,

        fatPerKg:
            fatPerKg

    };

}



// ======================================================
// THEKEDAAR CALCULATOR
// ======================================================
//
// Step 1:
//
// SNF = (Fat × 0.2) + (CLR ÷ 4) + 0.14
//
// Step 2:
//
// Use that SNF in the exact same milk-value
// calculation used previously.
//
// ======================================================

function truncateTo2(value) {
    return Math.floor((value + 1e-10) * 100) / 100;
}


function calcThekedaar() {

    const milk =
        parseFloat(
            document.getElementById("thekedaarMilk").value
        );

    const fat =
        parseFloat(
            document.getElementById("thekedaarFat").value
        );

    const clr =
        parseFloat(
            document.getElementById("thekedaarClr").value
        );

    const rate =
        parseFloat(
            document.getElementById("thekedaarRate").value
        );

    const method =
        document.getElementById("thekedaarMethod").value;


    // ==================================================
    // VALIDATE
    // ==================================================

    if (
        isNaN(milk) ||
        isNaN(fat) ||
        isNaN(clr) ||
        isNaN(rate)
    ) {

        alert("Please enter all values");

        return;

    }


    // ==================================================
    // CONVERT CLR TO SNF
    // ==================================================

    const fatComponent =
        fat * 0.2;

    const clrComponent =
        clr / 4;

    const constant =
        0.14;


    // ==================================================
    // RAW SNF
    // ==================================================

    const rawSnf =
        fatComponent +
        clrComponent +
        constant;


    // ==================================================
    // TRUNCATE TO 2 DECIMAL PLACES
    // WITHOUT ROUNDING
    // ==================================================

    const calculatedSnf =
        Math.floor(
            (rawSnf + 0.0000000001) * 100
        ) / 100;


    // ==================================================
    // USE THE TRUNCATED SNF
    // ==================================================

    const result =
        calculateMilkValue(
            milk,
            fat,
            calculatedSnf,
            rate,
            method
        );


    // ==================================================
    // DISPLAY SNF
    // ==================================================

    document.getElementById(
        "thekedaarCalculatedSnf"
    ).textContent =
        calculatedSnf.toFixed(2);


    // ==================================================
    // DISPLAY GHEE KG
    // ==================================================

    document.getElementById(
        "thekedaarGheeKg"
    ).textContent =
        result.fatPerKg.toFixed(2);


    // ==================================================
    // DISPLAY POWDER KG
    // ==================================================

    document.getElementById(
        "thekedaarPowderKg"
    ).textContent =
        result.snfPerKg.toFixed(2);


    // ==================================================
    // DISPLAY RESULTS
    // ==================================================

    document.getElementById(
        "thekedaarSnfPerKgRate"
    ).textContent =
        result.snfPerKgRate.toFixed(2);

    document.getElementById(
        "thekedaarFatPerKgRate"
    ).textContent =
        result.fatPerKgRate.toFixed(2);

    document.getElementById(
        "thekedaarPowderValue"
    ).textContent =
        result.powderValue.toFixed(2);

    document.getElementById(
        "thekedaarFatValue"
    ).textContent =
        result.fatValue.toFixed(2);

    document.getElementById(
        "thekedaarTotalValue"
    ).textContent =
        result.totalValue.toFixed(2);

    document.getElementById(
        "thekedaarAvgRate"
    ).textContent =
        result.avgRate.toFixed(2);


    // ==================================================
    // SHOW RESULT
    // ==================================================

    document.getElementById(
        "thekedaarResult"
    ).style.display = "block";


    // ==================================================
    // MOVE TO REFRESH
    // ==================================================

    document.getElementById(
        "thekedaarRefreshBtn"
    ).focus();

}



// ======================================================
// THEKEDAAR REFRESH
// ======================================================

function refreshThekedaar() {

    // Clear Quantity
    document.getElementById(
        "thekedaarMilk"
    ).value = "";


    // Clear Fat
    document.getElementById(
        "thekedaarFat"
    ).value = "";


    // Clear CLR
    document.getElementById(
        "thekedaarClr"
    ).value = "";


    // Rate intentionally remains unchanged.


    // Reset SNF Method
    document.getElementById(
        "thekedaarMethod"
    ).value = "60/40";


    // Hide previous results
    document.getElementById(
        "thekedaarResult"
    ).style.display = "none";


    // Focus Quantity for next entry
    document.getElementById(
        "thekedaarMilk"
    ).focus();

}



// ======================================================
// THEKEDAAR REFRESH ENTER
// ======================================================

function handleThekedaarRefreshKey(event) {

    if (event.key === "Enter") {

        event.preventDefault();

        refreshThekedaar();

    }

}



// ======================================================
// GENERAL ENTER-KEY NAVIGATION
// ======================================================

function moveCursor(
    event,
    nextElementId
) {

    if (event.key === "Enter") {

        event.preventDefault();


        const nextElement =
            document.getElementById(
                nextElementId
            );


        if (nextElement) {

            nextElement.focus();

        }

    }

}
