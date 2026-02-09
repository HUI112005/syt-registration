import { useEffect } from 'react';
import { useForm, Controller } from 'react-hook-form';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue
} from './ui/select';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle
} from './ui/card';

import { db } from "../../firebase";
import { collection, addDoc } from "firebase/firestore";

interface FormData {
  name: string;
  email: string;
  phone: string;
  school?: string;
  age: number;
  region: string;
  category: 'poster' | 'video';
  paperSize?: 'a4' | 'a3';
  submissionLink: string;
}

export function RegistrationForm({ onSuccess }: { onSuccess: () => void }) {
  const {
    control,
    handleSubmit,
    watch,
    setValue,
    formState: { errors }
  } = useForm<FormData>({
    defaultValues: {
      category: undefined,
      paperSize: undefined
    },
    shouldUnregister: false
  });

  const category = watch('category');

  /* 当切换到 video 时，自动清空 paperSize */
  useEffect(() => {
    if (category === 'video') {
      setValue('paperSize', undefined);
    }
  }, [category, setValue]);

  const onSubmit = async (data: FormData) => {
    if (data.category === 'poster' && !data.paperSize) {
      alert('Please select paper size');
      return;
    }

    try {
      await addDoc(collection(db, "registrations"), {
        ...data,
        paperSize: data.category === 'poster' ? data.paperSize : null,
        school: data.school || null,
        createdAt: new Date()
      });

      onSuccess();
    } catch (err) {
      console.error(err);
      alert('Submission failed. Please try again.');
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="w-full max-w-2xl">
      <Card>
        <CardHeader>
          <CardTitle>Registration Form</CardTitle>
          <CardDescription>Please fill in your information</CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">

          {/* Category */}
          <div>
            <Label>Competition Category *</Label>
            <Controller
              name="category"
              control={control}
              rules={{ required: 'Please select a competition category' }}
              render={({ field }) => (
                <Select value={field.value} onValueChange={field.onChange}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="poster">Poster Design</SelectItem>
                    <SelectItem value="video">1-Minute TikTok Video</SelectItem>
                  </SelectContent>
                </Select>
              )}
            />
            {errors.category && (
              <p className="text-sm text-red-500">{errors.category.message}</p>
            )}
          </div>

          {/* Name */}
          <Controller
            name="name"
            control={control}
            rules={{ required: 'Please enter your name' }}
            render={({ field }) => (
              <Input {...field} placeholder="Name" />
            )}
          />

          {/* Email */}
          <Controller
            name="email"
            control={control}
            rules={{ required: 'Email required' }}
            render={({ field }) => (
              <Input type="email" {...field} placeholder="Email" />
            )}
          />

          {/* Phone */}
          <Controller
            name="phone"
            control={control}
            rules={{
              required: 'Phone required',
              pattern: {
                value: /^[0-9+\-\s]{8,15}$/,
                message: 'Invalid phone number'
              }
            }}
            render={({ field }) => (
              <Input {...field} placeholder="Phone" />
            )}
          />

          {/* School */}
          <Controller
            name="school"
            control={control}
            render={({ field }) => (
              <Input {...field} placeholder="School Name (Optional)" />
            )}
          />

          {/* Age */}
          <Controller
            name="age"
            control={control}
            rules={{
              required: 'Age required',
              min: 13,
              max: 17
            }}
            render={({ field }) => (
              <Input type="number" {...field} placeholder="13–17" />
            )}
          />

          {/* Region */}
          <Controller
            name="region"
            control={control}
            rules={{ required: 'Region required' }}
            render={({ field }) => (
              <Input {...field} placeholder="Region" />
            )}
          />

          {/* Paper Size (Poster only) */}
          {category === 'poster' && (
            <div>
              <Label>Paper Size *</Label>
              <Controller
                name="paperSize"
                control={control}
                rules={{ required: 'Please select paper size' }}
                render={({ field }) => (
                  <Select value={field.value} onValueChange={field.onChange}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select paper size" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="a4">A4</SelectItem>
                      <SelectItem value="a3">A3</SelectItem>
                    </SelectContent>
                  </Select>
                )}
              />
              {errors.paperSize && (
                <p className="text-sm text-red-500">
                  {errors.paperSize.message}
                </p>
              )}
            </div>
          )}

          {/* Submission Link */}
          <div className="space-y-2">
            <Label>Submission Link *</Label>
            <Controller
              name="submissionLink"
              control={control}
              rules={{
                required: 'Please provide your submission link',
                pattern: {
                  value: /^https?:\/\//,
                  message: 'Please enter a valid URL'
                }
              }}
              render={({ field }) => (
                <Input
                  {...field}
                  placeholder="https://drive.google.com / TikTok"
                />
              )}
            />
            {errors.submissionLink && (
              <p className="text-sm text-red-500">
                {errors.submissionLink.message}
              </p>
            )}
          </div>

          <Button type="submit" className="w-full">
            Submit
          </Button>

        </CardContent>
      </Card>
    </form>
  );
}
