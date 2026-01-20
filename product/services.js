const servicesMenu = document.querySelectorAll(".service");
const serviceDetail = document.querySelector('.serviceDetails');
function removeActive(){
    servicesMenu.forEach(button => {
        button.classList.remove("active");
    })
}

servicesMenu.forEach(service => {
    service.addEventListener("click", () => {
        removeActive();
        service.classList.add("active");
        if(service.classList.contains("branding")){
            serviceDetail.innerHTML = `<div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Branding</h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis, ipsam tempore sed accusamus reprehenderit quidem nostrum impedit et porro ad error eius quibusdam magni quaerat alias, aperiam at fugiat soluta nesciunt quis. Ipsum, id dolorum!</p>
                <div class="serviceDetail__images">
                    <div>
                    <img src="../assets/services__img/branding2.jpg" alt="">
                    </div>
                    <div>
                    <img src="../assets/services__img/branding3.jpg" alt="">
                    </div>
                </div>
                <h4>Includes all Landed properties </h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Buy and Build</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>Land Banking</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
           
            <h4>Includes all Apartment and home rentals </h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Short-Lets</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>Apartment rentals</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <a href="../contact/contact.html" class="btn primary">Book for inspection</a>
            </div>
            
           
            <div class="serviceDetail__right">
                <article>
                    <h4>Buy And Build</h4>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                </article>
                <article>
                    <h4>Land Banking</h4>
                    <div>
                        <h2>#650,000 - #10,000,000</h2>
                        <p>For those who are looking to buy and Keep the land for appreciation purposes</p>
                    </div>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                    <p>Documentation will be ready two weeks after payment.</p>
                </article>
            </div>
        </div>`;
        }else if (service.classList.contains("consulting")){
            service.classList.add("active");
            serviceDetail.innerHTML = `
            <div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Consulting</h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis, ipsam tempore sed accusamus reprehenderit quidem nostrum impedit et porro ad error eius quibusdam magni quaerat alias, aperiam at fugiat soluta nesciunt quis. Ipsum, id dolorum!</p>
                <div class="serviceDetail__images">
                    <div>
                    <img src="../assets/services__img/consulting2.jpg" alt="">
                    </div>
                    <div>
                    <img src="../assets/services__img/consulting1.jpg" alt="">
                    </div>
                </div>
                <h4>Includes all Coperate trainings </h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Office productivity trainings</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>Sales and marketing trainings</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
           
            <h4>Includes all Seminars and public speaking </h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Seminars</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>public speaking</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <a href="../contact/contact.html" class="btn primary">Book for inspection</a>
            </div>
            
           
            <div class="serviceDetail__right">
                <article>
                    <h4>Office productivity trainings</h4>
                    <div>
                        <h2>#250,000</h2>
                        <p>For those who are looking to improve their office/work/employees productivness with our one day trainings
                    <div>
                        <h2>#1,000,000</h2>
                        <p>For those who are want to train their staff every week of the month for maximum result</p>
                    </div>
                </article>
                <article>
                    <h4>Land Banking</h4>
                    <div>
                        <h2>#650,000 - #10,000,000</h2>
                        <p>For those who are looking to buy and Keep the land for appreciation purposes</p>
                    </div>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                    <p>Documentation will be ready two weeks after payment.</p>
                </article>
            </div>
        </div>
            `;
        }else if(service.classList.contains("marketing")){
            service.classList.add("active");
            serviceDetail.innerHTML = `
            <div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Marketing</h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis, ipsam tempore sed accusamus reprehenderit quidem nostrum impedit et porro ad error eius quibusdam magni quaerat alias, aperiam at fugiat soluta nesciunt quis. Ipsum, id dolorum!</p>
                <div class="serviceDetail__images">
                    <div>
                        <img src="../assets/services__img/marketing1.jpg" alt="">
                    </div>
                    <div>
                    <img src="../assets/services__img/marketing2.jpg" alt="">
                    </div>
                </div>
                <h4>Includes all Coperate trainings </h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Office productivity trainings</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>Sales and marketing trainings</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
           
            <h4>Includes all Seminars and public speaking </h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Seminars</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>public speaking</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <a href="../contact/contact.html" class="btn primary">Book for inspection</a>
            </div>
            
           
            <div class="serviceDetail__right">
                <article>
                    <h4>Office productivity trainings</h4>
                    <div>
                        <h2>#250,000</h2>
                        <p>For those who are looking to improve their office/work/employees productivness with our one day trainings
                    <div>
                        <h2>#1,000,000</h2>
                        <p>For those who are want to train their staff every week of the month for maximum result</p>
                    </div>
                </article>
                <article>
                    <h4>Land Banking</h4>
                    <div>
                        <h2>#650,000 - #10,000,000</h2>
                        <p>For those who are looking to buy and Keep the land for appreciation purposes</p>
                    </div>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                    <p>Documentation will be ready two weeks after payment.</p>
                </article>
            </div>
        </div>
            `;
        }
        else if(service.classList.contains("real__estate")){
            service.classList.add("active");
            serviceDetail.innerHTML = `
            
            <div class="container serviceDetail__container">
            <div class="serviceDetail__left">
                <h2>Real Estate</h2>
                <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Officiis, ipsam tempore sed accusamus reprehenderit quidem nostrum impedit et porro ad error eius quibusdam magni quaerat alias, aperiam at fugiat soluta nesciunt quis. Ipsum, id dolorum!</p>
                <div class="serviceDetail__images">
                    <div>
                    <img src="../assets/services__img/landbank1.jpg" alt="">
                    </div>
                    <div>
                        <img src="../assets/services__img/realestate1.jpg" alt="">
                    </div>
                </div>
                <h4>Includes all Landed properties </h4>
            <p>Land lorem, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Buy and Build</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>Land Banking</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
           
            <h4>Includes all Apartment and home rentals </h4>
            <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Mollitia vitae nam nulla deserunt, hic repudiandae laudantium. Dolores quae aperiam laborum.</p>
            <article>
                <h5>Short-Lets</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <article>
                <h5>Apartment rentals</h5>
                <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Quis culpa, assumenda perspiciatis voluptatibus voluptatem ut modi! Excepturi atque praesentium veritatis perspiciatis, id culpa modi nostrum!</p>
            </article>
            <a href="../contact/contact.html" class="btn primary">Book for inspection</a>
            </div>
            
           
            <div class="serviceDetail__right">
                <article>
                    <h4>Buy And Build</h4>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                </article>
                <article>
                    <h4>Land Banking</h4>
                    <div>
                        <h2>#650,000 - #10,000,000</h2>
                        <p>For those who are looking to buy and Keep the land for appreciation purposes</p>
                    </div>
                    <div>
                        <h2>#15,000,000 - #10,000,000,000</h2>
                        <p>For those who are looking to buy and develope the land for residency or business purposes</p>
                    </div>
                    <p>Documentation will be ready two weeks after payment.</p>
                </article>
            </div>
        </div>
            
            `;
        }
    })
})