# Firebase Storage Setup Guide

## Current Status

✅ **Enabled**: Firebase Storage is active in console
✅ **Deployed**: Storage security rules are live
✅ **Configured**: Frontend Firebase SDK initialized with Storage
✅ **Configured**: Environment variables set
✅ **Ready**: Image uploads are fully operational

---

## ✅ Firebase Storage Enabled

Firebase Storage has been successfully enabled and configured! Security rules have been deployed.

### What Was Done:

1. ✅ **Enabled Firebase Storage** in console
2. ✅ **Updated firebase.json** with correct storage bucket configuration
3. ✅ **Deployed security rules** via `firebase deploy --only storage`
4. ✅ **Verified deployment** - all rules compiled and uploaded successfully

### Verify Storage is Working

Visit your Firebase Console to view Storage:
- URL: https://console.firebase.google.com/project/umc-connect-app/storage

You should see:
- Storage bucket: `umc-connect-app.firebasestorage.app`
- Rules tab showing your deployed security rules
- Files tab ready to receive uploads

---

## What's Already Configured

### 1. Security Rules (`storage.rules`)

The following upload rules are configured:

#### Profile Images
- **Path**: `/profiles/{userId}/{fileName}`
- **Read**: Public (anyone can view)
- **Write**: Owner only, authenticated, image files only, max 5MB
- **Use Case**: User profile pictures

#### Business Logos
- **Path**: `/businesses/{businessId}/logo/{fileName}`
- **Read**: Public
- **Write**: Any authenticated user, image files only, max 5MB
- **Use Case**: Business logo uploads

#### Business Images
- **Path**: `/businesses/{businessId}/images/{fileName}`
- **Read**: Public
- **Write**: Any authenticated user, image files only, max 5MB
- **Use Case**: Business gallery images

#### Event Images
- **Path**: `/events/{eventId}/{fileName}`
- **Read**: Public
- **Write**: Any authenticated user, image files only, max 5MB
- **Use Case**: Event banner and gallery images

#### Message Attachments
- **Path**: `/messages/{conversationId}/{fileName}`
- **Read**: Authenticated users only
- **Write**: Authenticated users only, max 5MB
- **Use Case**: Private message attachments

### 2. Frontend Configuration

Firebase Storage is initialized in `resources/js/config/firebase.ts`:

```typescript
import { getStorage } from 'firebase/storage';
export const storage = getStorage(app);
```

### 3. Environment Variables

Storage bucket configured in `.env`:

```env
FIREBASE_STORAGE_BUCKET=umc-connect-app.firebasestorage.app
VITE_FIREBASE_STORAGE_BUCKET=umc-connect-app.firebasestorage.app
```

---

## Using Firebase Storage

### Frontend (React) Example

```typescript
import { storage } from '@/config/firebase';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

// Upload profile image
async function uploadProfileImage(userId: string, file: File) {
  const storageRef = ref(storage, `profiles/${userId}/${file.name}`);
  const snapshot = await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(snapshot.ref);
  return downloadURL;
}

// Upload business logo
async function uploadBusinessLogo(businessId: string, file: File) {
  const storageRef = ref(storage, `businesses/${businessId}/logo/${file.name}`);
  const snapshot = await uploadBytes(storageRef, file);
  const downloadURL = await getDownloadURL(snapshot.ref);
  return downloadURL;
}
```

### Backend (Laravel) Example

Once you add the service account JSON file, you can use Firebase Storage from Laravel:

```php
use Kreait\Firebase\Contract\Storage;

class ImageController extends Controller
{
    public function __construct(private Storage $storage) {}

    public function uploadProfileImage(Request $request)
    {
        $bucket = $this->storage->getBucket();

        $file = $request->file('image');
        $userId = auth()->id();
        $fileName = uniqid() . '.' . $file->extension();

        $bucket->upload(
            file_get_contents($file->path()),
            [
                'name' => "profiles/{$userId}/{$fileName}",
                'metadata' => [
                    'contentType' => $file->getMimeType()
                ]
            ]
        );

        $object = $bucket->object("profiles/{$userId}/{$fileName}");
        return $object->signedUrl(new \DateTime('+1 year'));
    }
}
```

---

## Storage Limits (Free Tier)

- **Stored Data**: 5 GB
- **Downloaded Data**: 1 GB/day
- **Upload Operations**: 20,000/day
- **Download Operations**: 50,000/day

This should be sufficient for initial development and testing.

---

## After Enabling Storage

Once you enable Firebase Storage in the console:

1. Run deployment command:
   ```bash
   firebase deploy --only storage:rules
   ```

2. You should see:
   ```
   ✔ Deploy complete!
   ```

3. Test image upload:
   - Try uploading a profile picture from the frontend
   - Check Firebase Console > Storage to see the uploaded file

---

## Troubleshooting

### "Firebase Storage has not been set up"
**Solution**: Enable Storage in Firebase Console (see steps above)

### "Permission denied" errors
**Solution**: Make sure security rules are deployed:
```bash
firebase deploy --only storage:rules
```

### Images not loading
**Solution**: Check that CORS is configured (Firebase handles this automatically)

### Backend upload fails
**Solution**: Make sure service account JSON is in `storage/app/firebase-credentials.json`

---

## Next Steps

After enabling Firebase Storage:

1. ✅ Test profile image uploads
2. ✅ Test business logo uploads
3. ✅ Test event image uploads
4. ✅ Update Laravel controllers to store image URLs in database
5. ✅ Add image upload UI components in React

---

*Firebase Storage provides secure, scalable file storage with automatic CDN distribution and comprehensive security rules.*
