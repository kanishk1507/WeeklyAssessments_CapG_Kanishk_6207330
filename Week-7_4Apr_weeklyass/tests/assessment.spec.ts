import { test } from '@playwright/test';
import data from '../../testdata/booker.json';

test('API testing', async({request})=>{
    let baseURL = data.baseURL;

    // 1. Create Token
    let r1 = await request.post(`${baseURL}/auth`, {
        data: {
            username: data.username,
            password: data.password
        }, ignoreHTTPSErrors: true
    })
    console.log(await r1.json());
    let token = (await r1.json()).token;
    console.log(token);

    // 2.Get All Bookings
    let r2 = await request.get(`${baseURL}/booking`, {
        ignoreHTTPSErrors: true
    })
    console.log(await r2.json());
    let bookingId = (await r2.json())[0].bookingid;
    console.log(bookingId);


    // 3.Specific Booking
    let r3 = await request.get(`${baseURL}/booking/${bookingId}`, {
        ignoreHTTPSErrors: true
    })
    console.log(await r3.status());
    console.log(await r3.json());


    // 4. Create Booking
    let r4 = await request.post(`${baseURL}/booking`, {
        data: {
            firstname: data.firstname,
            lastname: data.lastname,
            totalprice: data.totalprice,
            depositpaid: data.depositpaid,
            bookingdates: {
                checkin: data.bookingdates.checkin,
                checkout: data.bookingdates.checkout
            },
            additionalneeds: data.additionalneeds
        }, ignoreHTTPSErrors: true
    })
    console.log(await r4.status());
    console.log(await r4.json());
    let newBookingId = (await r4.json()).bookingid;
    console.log(newBookingId);

    // 5. Update Booking
    let r5 = await request.put(`${baseURL}/booking/${newBookingId}`, {
        headers: {
            Cookie: `token=${token}`
        },
        data: {
            firstname: data.firstname,
            lastname: data.lastname,
            totalprice: data.totalprice,
            depositpaid: data.depositpaid,
            bookingdates: {
                checkin: data.bookingdates.checkin,
                checkout: data.bookingdates.checkout
            },
            additionalneeds: data.additionalneeds
        }, ignoreHTTPSErrors: true
    })
    console.log(await r5.status());
    console.log(await r5.json());

    // 6. Partial Update Booking (PATCH) ──────────────────────────────
    let r6 = await request.patch(`${baseURL}/booking/${newBookingId}`, {
        headers: {
            Cookie: `token=${token}`
        },
        data: {
            firstname: data.updatedFirstname,   // add these fields to booker.json
            lastname: data.updatedLastname,
            totalprice: data.updatedTotalprice
        }, ignoreHTTPSErrors: true
    })
    console.log("PATCH Status  :", await r6.status());
    console.log("PATCH Response:", await r6.json());

    // 7. Delete Booking ──────────────────────────────────────────────
    let r7 = await request.delete(`${baseURL}/booking/${newBookingId}`, {
        headers: {
            Cookie: `token=${token}`
        }, ignoreHTTPSErrors: true
    })
    console.log("DELETE Status :", await r7.status());   // expect 201
    console.log("DELETE Body   :", await r7.text());     // "Created" (API quirk)

    let r8 = await request.get(`${baseURL}/booking/${newBookingId}`, {
        ignoreHTTPSErrors: true
    })
    console.log("Verify DELETE Status:", await r8.status());
})