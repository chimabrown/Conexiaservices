//======================== packages toggle
const propertyButtons = document.querySelectorAll('.property__buttons button');
const propertyTableBody = document.querySelector('.property tbody');
const removeActiveClass = () => {
    propertyButtons.forEach(button => {
       button.classList.remove("active")
    })
}

propertyButtons.forEach(button => {
    button.addEventListener("click", () => {
        removeActiveClass();
        if(button.classList.contains("house"))
            {
                button.classList.add('active');
                propertyTableBody.innerHTML = `
                <tr>
                        <td>GreenLand Estate</td>
                        <td>Lagos</td>
                        <td>13,500,000</td>
                    </tr>
                    <tr>
                        <td>VGC</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ehimiri</td>
                        <td>Abia</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                </tbody>
            </table>
        `
            }
            else if(button.classList.contains('rent')){
                button.classList.add("active");
                propertyTableBody.innerHTML = `
                <tr>
                        <td>Two bedroom</td>
                        <td>Ajah Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Self contain</td>
                        <td>Mowe</td>
                        <td>800,000</td>
                    </tr>
                    <tr>
                        <td>Four bedroom Duplex</td>
                        <td>VGC</td>
                        <td>15,500,000</td>
                    </tr>
                    <tr>
                        <td>Three bedroom</td>
                        <td>Isolo</td>
                        <td>3,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                </tbody>
            </table>
        `
            }
            else{
                button.classList.add("active");
                propertyTableBody.innerHTML = `
                <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                    <tr>
                        <td>Ikore</td>
                        <td>Lagos</td>
                        <td>1,500,000</td>
                    </tr>
                </tbody>
            </table>`
            }
        
    })
})