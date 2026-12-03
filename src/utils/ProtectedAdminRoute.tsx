"use client";

import { onAuthStateChanged } from "firebase/auth";
import { db, auth } from "@/lib/firebase/Init";
import { useRouter } from "next/navigation";
import { ReactNode, useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";

interface ProtectedAdminRouteProps{
    children: ReactNode
}

export default function ProtectedAdminRoute({children}: ProtectedAdminRouteProps){
    const router = useRouter();
    const [loading, setLoading] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    useEffect(()=>{
        const unsubscribe = onAuthStateChanged(auth, async(user) =>{

            // AUTHENTICATION: check user is login or not
            if(!user){
                setIsAdmin(false);
                router.replace("/auth/login");
                return;
            }

            // AUTHORIZATION
            try{
                // get document based on admin id
                const adminRef = doc(db, "users", user.uid);
                const adminSnapshot = await getDoc(adminRef);

                // make sure document is exists, and role is admin
                if(adminSnapshot.exists() && adminSnapshot.data().role === "admin") {
                    setIsAdmin(true);
                } else {
                    setIsAdmin(false);
                    router.replace("/");
                }
            } catch (error){
                console.error("Failed to verify admin:", error);

                setIsAdmin(false);
                router.replace("/auth/login");
            } finally {
                setLoading(false);
            }
        });

        return () => unsubscribe();
    }, [router]);

    if(loading){
        return <div>Checking authorization...</div>;
    }

    if(!isAdmin){
        return null;
    }

    return children;
}