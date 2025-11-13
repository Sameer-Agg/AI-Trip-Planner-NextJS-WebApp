import { v } from "convex/values";
import { mutation, query } from "./_generated/server";

export const CreateTripDetails = mutation({
    args:{
        tripId:v.string(),
        tripDetail:v.any(),
        userId:v.id('UserTable')
    },
    handler:async(ctx,args)=>{
        const result = await ctx.db.insert("TripDetailTable",{
            tripDetail:args.tripDetail,
            tripId:args.tripId,
            userId:args.userId
        
        });
        
    }
    
})

export const GetUserTrips = query({
    args:{
        uid:v.id('UserTable')
    },
    handler:async(ctx,args)=>{
        const result = await ctx.db.query("TripDetailTable")
        .filter((q)=>q.eq(q.field('userId'),args.uid))
        .order('desc')
        .collect();
        return result;
    
    }
})

export const GetTripDetailsbyID = query({
    args:{
        uid:v.id('UserTable'),
        tripId:v.string()
    },
    handler:async(ctx,args)=>{
        const result = await ctx.db.query("TripDetailTable")
        .filter((q)=>q.and(
            q.eq(q.field('userId'),args.uid),
        q.eq(q.field('tripId'),args.tripId)
        ))
       
        .collect();
        return result[0];
    
    }
})