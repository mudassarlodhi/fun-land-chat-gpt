import type { KeyboardEvent } from 'react';
import { FaArrowUp } from 'react-icons/fa';
import { Button } from '../ui/button';
import { useForm } from 'react-hook-form';

export type ChatFormData = {
   prompt: string;
};

type Props = {
   onSubmit: (data: ChatFormData) => void;
};

const ChatInput = ({ onSubmit }: Props) => {
   const { register, handleSubmit, reset, formState } = useForm<ChatFormData>();

   const submit = handleSubmit((data) => {
      reset({ prompt: '' });
      onSubmit(data);
   });

   const onKeyDown = (e: KeyboardEvent<HTMLFormElement>) => {
      if (e.key === 'Enter' && !e.shiftKey) {
         e.preventDefault();
         submit();
      }
   };

   return (
      <form
         onSubmit={submit}
         onKeyDown={onKeyDown}
         className="flex flex-col gap-2 items-end border-2 rounded-3xl p-4"
      >
         <textarea
            className="w-full border-0 focus:outline-0 resize-none"
            placeholder="Ask Anything...."
            maxLength={1000}
            autoFocus
            {...register('prompt', {
               required: true,
               validate: (value) => value.trim().length > 0,
            })}
         />
         <Button className="rounded-full w-9 h-9" disabled={!formState.isValid}>
            <FaArrowUp />
         </Button>
      </form>
   );
};

export default ChatInput;
