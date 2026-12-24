const {get,put}=require('@vercel/blob')
exports.read=async()=>{
 const r=process.env.BLOB_READ_WRITE_TOKEN && await get('posts.json',{access:'private',useCache:false})
 return {posts:r?await new Response(r.stream).json():[],etag:r?.blob?.etag}
}
exports.save=(posts,etag)=>put('posts.json',JSON.stringify(posts),{access:'private',addRandomSuffix:false,allowOverwrite:!!etag,ifMatch:etag})
exports.seed=[
['whatsapp','Patient bookings','How to turn WhatsApp enquiries into booked appointments','A patient asks, “How much is a consultation?” What your receptionist sends next can make booking a lot easier.',
'Answer the question first','Ask your team to keep an approved fee list beside the inbox. A reply might read, “Our consultation costs Rs [fee]. That includes [what’s covered]. Would you prefer a morning or evening visit?” Replace the brackets before sending.',
'Offer two real openings','Check the calendar before replying. Give two available times with the day and branch. Once the patient chooses, confirm the slot and share a map pin. Keep medical details out of the booking exchange.',
'Count the results on Friday','For clinic growth in Pakistan, start with one number your team can measure. Divide bookings by unique new WhatsApp enquiries. If 8 of 40 people book, that’s 20%. Try the new reply for a week and compare similar enquiry types.'],
['maps','Local SEO','Can patients find your Islamabad clinic on Maps?','Walk the route from a map search to your front door and spot where new patients might get lost.',
'Start outside the clinic','Search for the practice on a phone. Compare the listed name, sector and opening hours with the entrance sign. Check whether the pin directs a visitor to the right side of the building.',
'Write the last fifty metres','Add a sentence to your confirmation message naming the nearest landmark, floor and entrance. Ask someone who has never visited to test those directions.',
'Track calls for directions','Keep a tally for two weeks. If the same question keeps coming up, add the answer to your website and booking message.'],
['revenue','Revenue','What does a booked patient actually cost?','Compare campaigns using attended appointments and a simple calculation in rupees.',
'Follow one group','Choose enquiries received during one month. Give those patients time to attend before counting results. Record the campaign and attendance status without copying patient details into marketing reports.',
'Calculate the cost','Suppose you spend Rs 30,000 and receive 60 enquiries. Each costs Rs 500. If ten new patients attend, the advertising cost per attended visit is Rs 3,000.',
'Check the margin','Compare that cost with collected fees after direct costs. Account for overhead before drawing conclusions about profit. If many patients book but few attend, review reminders before increasing the ad budget.']
].map(([slug,category,title,intro,...body])=>({slug,category,title,intro,body}))
