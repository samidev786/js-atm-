var amount = +prompt(`enter amount`)
if(isNaN(amount)){
    console.log(`you entered incorrect data`)
}
else{
    var fivethNotes = Math.floor(amount/5000);
    var remainingAmount1 = amount%5000;
    
    var thNotes = Math.floor(remainingAmount1/1000)
    var remainingAmount2 = remainingAmount1%1000

    var fiveHNotes = Math.floor(remainingAmount2/500)
    var remainingAmount3 = remainingAmount2%500

    var hundNotes = Math.floor(remainingAmount3/100)
    var remainingAmount4 = remainingAmount3%100

    var fiftyNotes = Math.floor(remainingAmount4/50)
    var remainingAmount5 = remainingAmount4%50

    var tenNotes = Math.floor(remainingAmount5/10)
}

document.writeln(`
    <div style="width: 80%;display: block;margin: auto;">
    <h1 style='text-align:center;'>ATM Machine</h1>
        <table cellspacing="5" cellpadding ="5">
            <tr>
                <td>Entered Amount</td>
                <td>${amount}</td>
            </tr>
            <tr>
                <td>5k notes</td>
                <td>${fivethNotes}</td>
            </tr>
            <tr>
                <td>1k notes</td>
                <td>${thNotes}</td>
            </tr>
            <tr>
                <td>500 notes</td>
                <td>${fiveHNotes}</td>
            </tr>
            <tr>
                <td>100 notes</td>
                <td>${hundNotes}</td>
            </tr>
            <tr>
                <td>50 notes</td>
                <td>${fiftyNotes}</td>
            </tr>
            <tr>
                <td>10 notes</td>
                <td>${tenNotes}</td>
            </tr>
        </table>

    </div>
    `)