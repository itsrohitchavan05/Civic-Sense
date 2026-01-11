"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { User, MapPin, Shield } from 'lucide-react';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { useIssues } from '@/context/issue-context';


export default function ProfilePage() {
  const profileAvatar = PlaceHolderImages.find(p => p.id === 'profile-avatar');
  const { myReports } = useIssues();

  return (
    <div className="flex flex-col gap-6">
      <header>
        <h1 className="text-3xl font-bold font-headline tracking-tight text-foreground">
          My Profile
        </h1>
        <p className="text-muted-foreground">Your community engagement details.</p>
      </header>

      <Card className="w-full max-w-lg mx-auto mt-4">
        <CardHeader className="items-center text-center">
          <Avatar className="w-24 h-24 mb-4 border-4 border-primary/20">
            {profileAvatar && (
                <AvatarImage 
                    src={profileAvatar.imageUrl} 
                    alt="User Avatar"
                    data-ai-hint={profileAvatar.imageHint}
                />
            )}
            <AvatarFallback>PS</AvatarFallback>
          </Avatar>
          <CardTitle className="font-headline text-2xl">Priya Singh</CardTitle>
          <Badge variant="outline" className="mt-2">Citizen</Badge>
        </CardHeader>
        <CardContent className="mt-4 grid gap-4 text-sm">
          <div className="flex items-center">
            <User className="w-5 h-5 mr-3 text-muted-foreground" />
            <span className="font-semibold">Username:</span>
            <span className="ml-2 text-muted-foreground">priya_singh</span>
          </div>
          <div className="flex items-center">
            <MapPin className="w-5 h-5 mr-3 text-muted-foreground" />
            <span className="font-semibold">City:</span>
            <span className="ml-2 text-muted-foreground">Pune City</span>
          </div>
          <div className="flex items-center">
            <Shield className="w-5 h-5 mr-3 text-muted-foreground" />
            <span className="font-semibold">Issues Reported:</span>
            <span className="ml-2 text-muted-foreground">{myReports.length}</span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
